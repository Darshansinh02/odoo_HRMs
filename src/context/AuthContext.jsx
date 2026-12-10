import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../supabaseClient';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [role, setRole] = useState('employee'); // 'admin' or 'employee'

    useEffect(() => {
        if (!isSupabaseConfigured()) {
            // Mock mode for demo
            setLoading(false);
            return;
        }

        // Check active session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setUser(session?.user ?? null);
            if (session?.user) fetchUserRole(session.user.id);
            else setLoading(false);
        });

        const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
            if (session?.user) fetchUserRole(session.user.id);
            else {
                setRole('employee');
                setLoading(false);
            }
        });

        return () => listener.subscription.unsubscribe();
    }, []);

    const fetchUserRole = async (userId) => {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('role')
                .eq('id', userId)
                .single();

            if (data) setRole(data.role);
        } catch (error) {
            console.error("Error fetching role", error);
        } finally {
            setLoading(false);
        }
    };

    const signIn = async (email, password) => {
        if (!isSupabaseConfigured()) {
            // Mock login
            setUser({ email, id: 'mock-id' });
            setRole(email.includes('admin') ? 'admin' : 'employee');
            return { error: null };
        }
        return supabase.auth.signInWithPassword({ email, password });
    };

    const signUp = async (email, password, fullName) => {
        if (!isSupabaseConfigured()) {
            return { error: { message: "Cannot sign up in mock mode" } };
        }
        return supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: fullName,
                },
            },
        });
    };

    const signOut = async () => {
        try {
            if (isSupabaseConfigured()) {
                const { error } = await supabase.auth.signOut();
                if (error) throw error;
            }
        } catch (error) {
            console.error("Error signing out", error);
        } finally {
            setUser(null);
            setRole('employee');
            Object.keys(localStorage)
                .filter((key) => key.startsWith('sb-') && key.endsWith('-auth-token'))
                .forEach((key) => localStorage.removeItem(key));
        }

        return { error: null };
    };

    const resetPassword = async (email) => {
        if (!isSupabaseConfigured()) {
            return { error: null, data: { message: "Mock password reset email sent" } };
        }
        return supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/update-password`,
        });
    };

    const updatePassword = async (newPassword) => {
        if (!isSupabaseConfigured()) {
            return { error: null, data: { user: { ...user }, session: {} } };
        }
        return supabase.auth.updateUser({ password: newPassword });
    };

    const value = {
        user,
        role,
        signIn,
        signUp,
        signOut,
        resetPassword,
        updatePassword,
        loading,
        isMock: !isSupabaseConfigured()
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    return useContext(AuthContext);
};

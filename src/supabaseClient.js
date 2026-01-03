
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;


export const isSupabaseConfigured = () => {
    return supabaseUrl && supabaseAnonKey;
};

const createMockSupabase = () => {
    return {
        auth: {
            getSession: () => Promise.resolve({ data: { session: { user: { id: 'mock-id', email: 'demo@dayflow.com' } } } }),
            onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => { } } } }),
            signInWithPassword: () => Promise.resolve({ data: { user: { id: 'mock-id', email: 'demo@dayflow.com' } }, error: null }),
            signOut: () => Promise.resolve({ error: null }),
            signUp: () => Promise.resolve({ data: { user: { id: 'mock-id', email: 'demo@dayflow.com' } }, error: null }),
            resetPasswordForEmail: () => Promise.resolve({ error: null }),
            updateUser: () => Promise.resolve({ error: null }),
        },
        from: (table) => {
            const chain = {
                select: () => chain,
                insert: (data) => {
                    const inserted = Array.isArray(data) ? data : [data];
                    const insertChain = {
                        select: () => insertChain,
                        single: () => Promise.resolve({ data: inserted[0], error: null }),
                        then: (resolve) => resolve({ data: inserted, error: null })
                    };
                    return insertChain;
                },
                update: (data) => chain, // Return chain for further filters like eq
                eq: (col, val) => chain,
                single: () => Promise.resolve({ data: null, error: null }),
                order: () => chain,
                limit: () => Promise.resolve({ data: [], error: null }),
                maybeSingle: () => Promise.resolve({ data: null, error: null }), // Useful for checking if record exists
                then: (resolve) => resolve({ data: [], error: null }) // Allow direct await on chain
            };
            return chain;
        },
    };
};

export const supabase = isSupabaseConfigured()
    ? createClient(supabaseUrl, supabaseAnonKey)
    : createMockSupabase();

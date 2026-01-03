import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../supabaseClient';
import { User, Mail, Phone, MapPin, Briefcase, Hash } from 'lucide-react';

const Profile = () => {
    const { user } = useAuth();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            fetchProfile();
        }
    }, [user]);

    const fetchProfile = async () => {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .single();

            if (error) throw error;
            setProfile(data);
        } catch (error) {
            console.error('Error fetching profile:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-container fade-in">
            <h1 style={{ marginBottom: '2rem' }}>My Profile</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
                    <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), #3b82f6)', margin: '0 auto 1.5rem auto', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', fontWeight: 'bold' }}>
                        {profile?.full_name ? profile.full_name[0] : user?.email?.[0].toUpperCase()}
                    </div>
                    <h2 style={{ marginBottom: '0.5rem' }}>{profile?.full_name || 'User'}</h2>
                    <p style={{ color: 'var(--text-muted)', textTransform: 'capitalize' }}>{profile?.role || 'Employee'}</p>

                    {/* Display Employee ID */}
                    <div style={{ marginTop: '1rem', background: 'rgba(255,255,255,0.1)', padding: '0.5rem 1rem', borderRadius: '100px', display: 'inline-block', fontSize: '0.9rem', border: '1px solid var(--border-color)' }}>
                        ID: <span style={{ fontFamily: 'monospace', fontWeight: 'bold', color: 'var(--primary)' }}>{profile?.employee_id || '---'}</span>
                    </div>

                    <div style={{ marginTop: '2rem', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', color: 'var(--text-muted)' }}><Mail size={18} /> {user?.email}</div>
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', color: 'var(--text-muted)' }}><Phone size={18} /> {profile?.phone || '+1 (555) 123-4567'}</div>
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', color: 'var(--text-muted)' }}><MapPin size={18} /> {profile?.address || 'New York, USA'}</div>
                    </div>
                </div>

                <div className="md:col-span-2 glass-panel" style={{ padding: '2rem' }}>
                    <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>Personal Information</h3>
                    <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Full Name</label>
                            <input type="text" className="input-field" defaultValue={profile?.full_name} disabled />
                        </div>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Employee ID</label>
                            <div className="input-field" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.8 }}>
                                <Hash size={16} />
                                {profile?.employee_id || 'Generating...'}
                            </div>
                        </div>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Email Address</label>
                            <input type="email" className="input-field" defaultValue={user?.email} disabled style={{ opacity: 0.7 }} />
                        </div>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Phone Number</label>
                            <input type="tel" className="input-field" defaultValue={profile?.phone} placeholder="+1..." />
                        </div>
                        <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Address</label>
                            <input type="text" className="input-field" defaultValue={profile?.address} placeholder="Street address..." />
                        </div>

                        <div style={{ gridColumn: '1 / -1', marginTop: '1rem' }}>
                            <button type="button" className="btn-primary" style={{ width: 'auto' }} onClick={() => alert('Update logic to be implemented')}>Save Changes</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Profile;
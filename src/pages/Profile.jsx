
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Phone, MapPin, Briefcase } from 'lucide-react';

const Profile = () => {
    const { user } = useAuth();

    return (
        <div className="page-container fade-in">
            <h1 style={{ marginBottom: '2rem' }}>My Profile</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
                    <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), #3b82f6)', margin: '0 auto 1.5rem auto', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', fontWeight: 'bold' }}>
                        {user?.email?.[0].toUpperCase()}
                    </div>
                    <h2 style={{ marginBottom: '0.5rem' }}>{user?.email?.split('@')[0]}</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Software Engineer</p>

                    <div style={{ marginTop: '2rem', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', color: 'var(--text-muted)' }}><Mail size={18} /> {user?.email}</div>
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', color: 'var(--text-muted)' }}><Phone size={18} /> +1 (555) 123-4567</div>
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', color: 'var(--text-muted)' }}><MapPin size={18} /> New York, USA</div>
                    </div>
                </div>

                <div className="md:col-span-2 glass-panel" style={{ padding: '2rem' }}>
                    <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>Personal Information</h3>
                    <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>First Name</label>
                            <input type="text" className="input-field" defaultValue={user?.email?.split('@')[0]} />
                        </div>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Last Name</label>
                            <input type="text" className="input-field" defaultValue="User" />
                        </div>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Email Address</label>
                            <input type="email" className="input-field" defaultValue={user?.email} disabled style={{ opacity: 0.7 }} />
                        </div>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Phone Number</label>
                            <input type="tel" className="input-field" defaultValue="+1 (555) 123-4567" />
                        </div>
                        <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Address</label>
                            <input type="text" className="input-field" defaultValue="123 Main St, New York, NY 10001" />
                        </div>

                        <div style={{ gridColumn: '1 / -1', marginTop: '1rem' }}>
                            <button type="button" className="btn-primary" style={{ width: 'auto' }}>Save Changes</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Profile;

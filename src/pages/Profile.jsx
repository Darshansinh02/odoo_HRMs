import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../supabaseClient';
import { User, Mail, Phone, MapPin, Briefcase, Hash } from 'lucide-react';

const COUNTRY_CODES = [
    { code: '+1', country: 'US/CA', limit: 10 },
    { code: '+44', country: 'UK', limit: 10 },
    { code: '+91', country: 'IN', limit: 10 },
    { code: '+61', country: 'AU', limit: 9 },
    { code: '+81', country: 'JP', limit: 10 },
    { code: '+49', country: 'DE', limit: 11 },
    { code: '+86', country: 'CN', limit: 11 },
    { code: '+33', country: 'FR', limit: 9 },
    { code: '+971', country: 'UAE', limit: 9 },
    { code: '+966', country: 'SA', limit: 9 },
    { code: '+7', country: 'RU', limit: 10 },
];

const Profile = () => {
    const { user, isMock } = useAuth();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    // Form states
    const [phoneCode, setPhoneCode] = useState('+1');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [formData, setFormData] = useState({
        address: ''
    });

    useEffect(() => {
        if (user) {
            fetchProfile();
        }
    }, [user]);

    useEffect(() => {
        if (profile?.phone) {
            const sortedCodes = [...COUNTRY_CODES].sort((a, b) => b.code.length - a.code.length);
            const found = sortedCodes.find(c => profile.phone.startsWith(c.code));

            if (found) {
                setPhoneCode(found.code);
                // Extract only digits from the rest of the string
                const rawNumber = profile.phone.slice(found.code.length).replace(/\D/g, '');
                setPhoneNumber(rawNumber);
            } else {
                setPhoneNumber(profile.phone);
            }
        }
        if (profile?.address) {
            setFormData(prev => ({ ...prev, address: profile.address }));
        }
    }, [profile]);

    const handlePhoneChange = (e) => {
        const value = e.target.value.replace(/\D/g, '');
        const currentLimit = COUNTRY_CODES.find(c => c.code === phoneCode)?.limit || 15;

        if (value.length <= currentLimit) {
            setPhoneNumber(value);
        }
    };

    const getCurrentLimit = () => {
        return COUNTRY_CODES.find(c => c.code === phoneCode)?.limit || 15;
    };

    const fetchProfile = async () => {
        if (isMock) {
            setProfile({
                full_name: 'Demo User',
                role: 'Administrator',
                employee_id: 'EMP-001',
                phone: '+1 (555) 000-0000',
                address: '123 Mock Lane, Demo City'
            });
            setLoading(false);
            return;
        }

        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', user.id)
                .single();

            if (error) throw error;
            setProfile(data);
            // formData is updated in the useEffect dependent on profile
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
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', color: 'var(--text-muted)' }}>
                            <Phone size={18} />
                            {profile?.phone || `${phoneCode} ${phoneNumber}`}
                        </div>
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', color: 'var(--text-muted)' }}><MapPin size={18} /> {profile?.address || 'New York, USA'}</div>
                    </div>
                </div>

                <div className="md:col-span-2 glass-panel" style={{ padding: '2rem' }}>
                    <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>Personal Information</h3>
                    <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Full Name</label>
                            <input type="text" className="input-field" defaultValue={profile?.full_name} disabled title="Contact Admin to change name" />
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
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <select
                                    className="input-field"
                                    style={{ width: '110px', paddingRight: '0' }}
                                    value={phoneCode}
                                    onChange={(e) => setPhoneCode(e.target.value)}
                                >
                                    {COUNTRY_CODES.map(country => (
                                        <option key={country.code} value={country.code}>
                                            {country.code} ({country.country})
                                        </option>
                                    ))}
                                </select>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={phoneNumber}
                                    onChange={handlePhoneChange}
                                    placeholder="Number..."
                                    style={{ flex: 1 }}
                                />
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.25rem' }}>
                                <small style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                                    {phoneNumber.length} / {getCurrentLimit()} digits
                                </small>
                            </div>
                        </div>
                        <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Address</label>
                            <input
                                type="text"
                                className="input-field"
                                value={formData.address}
                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                placeholder="123 Street Name, City, Country"
                            />
                        </div>

                        <div style={{ gridColumn: '1 / -1', marginTop: '1rem' }}>
                            <button
                                type="button"
                                className="btn-primary"
                                style={{ width: 'auto' }}
                                onClick={() => {
                                    // Construct full phone
                                    const fullPhone = `${phoneCode} ${phoneNumber}`;
                                    // TODO: Implement update to Supabase
                                    alert(`Update to be implemented.\nPhone: ${fullPhone}\nAddress: ${formData.address}`);
                                }}
                            >
                                Save Changes
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Profile;
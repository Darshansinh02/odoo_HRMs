import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, User, ChevronDown, Bell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const TopBar = () => {
    const { user, signOut, role } = useAuth();
    const navigate = useNavigate();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isCheckedIn, setIsCheckedIn] = useState(false);
    const [checkInTime, setCheckInTime] = useState(null);

    const handleCheckInOut = () => {
        if (isCheckedIn) {
            setIsCheckedIn(false);
            setCheckInTime(null);
        } else {
            setIsCheckedIn(true);
            setCheckInTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
        }
    };

    return (
        <header className="glass-panel" style={{
            marginBottom: '2rem',
            padding: '1rem 2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderRadius: '16px',
            border: '1px solid var(--border-color)'
        }}>
            {/* Left Side: Page Title or Breadcrumbs (optional) */}
            <h2 style={{ fontSize: '1.25rem', margin: 0, color: 'var(--text-main)' }}>
                Welcome, {user?.email?.split('@')[0] || 'User'}
            </h2>

            {/* Right Side: Actions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>

                {/* Attendance Widget */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingRight: '2rem', borderRight: '1px solid var(--border-color)' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            {isCheckedIn ? 'Checked In' : 'Not Working'}
                        </span>
                        <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>
                            {isCheckedIn ? checkInTime : '--:--'}
                        </span>
                    </div>

                    <button
                        onClick={handleCheckInOut}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.5rem 1rem',
                            borderRadius: '100px',
                            background: isCheckedIn ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                            color: isCheckedIn ? 'var(--danger)' : 'var(--success)',
                            border: `1px solid ${isCheckedIn ? 'var(--danger)' : 'var(--success)'}`,
                            fontWeight: '600',
                            fontSize: '0.85rem',
                            minWidth: '110px',
                            justifyContent: 'center'
                        }}
                    >
                        <div style={{
                            width: '8px', height: '8px', borderRadius: '50%',
                            background: isCheckedIn ? 'var(--danger)' : 'var(--success)'
                        }} />
                        {isCheckedIn ? 'Check Out' : 'Check In'}
                    </button>
                </div>

                {/* Profile Dropdown */}
                <div style={{ position: 'relative' }}>
                    <button
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                    >
                        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), #3b82f6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'white' }}>
                            {user?.email?.[0]?.toUpperCase()}
                        </div>
                        <ChevronDown size={16} color="var(--text-muted)" />
                    </button>

                    {isDropdownOpen && (
                        <div className="glass-panel" style={{
                            position: 'absolute',
                            top: '120%',
                            right: 0,
                            width: '200px',
                            padding: '0.5rem',
                            zIndex: 50,
                            boxShadow: '0 10px 25px rgba(0,0,0,0.5)'
                        }}>
                            <div style={{ padding: '0.75rem', borderBottom: '1px solid var(--border-color)', marginBottom: '0.5rem' }}>
                                <div style={{ fontWeight: '600' }}>{user?.email?.split('@')[0]}</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{role}</div>
                            </div>

                            <button
                                onClick={() => { setIsDropdownOpen(false); navigate('/profile'); }}
                                style={{ width: '100%', padding: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.75rem', borderRadius: '8px', background: 'transparent', color: 'var(--text-main)', transition: 'background 0.2s', textAlign: 'left' }}
                                onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.05)'}
                                onMouseLeave={(e) => e.target.style.background = 'transparent'}
                            >
                                <User size={16} /> My Profile
                            </button>

                            <button
                                onClick={async () => {
                                    setIsDropdownOpen(false);
                                    await signOut();
                                    navigate('/login', { replace: true });
                                }}
                                style={{ width: '100%', padding: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.75rem', borderRadius: '8px', background: 'transparent', color: 'var(--danger)', transition: 'background 0.2s', textAlign: 'left' }}
                                onMouseEnter={(e) => e.target.style.background = 'rgba(239, 68, 68, 0.1)'}
                                onMouseLeave={(e) => e.target.style.background = 'transparent'}
                            >
                                <LogOut size={16} /> Log Out
                            </button>
                        </div>
                    )}
                </div>

            </div>
        </header>
    );
};

export default TopBar;

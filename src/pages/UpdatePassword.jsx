import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Hexagon, Lock } from 'lucide-react';
import './Login.css';

const UpdatePassword = () => {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const { updatePassword, user, loading: authLoading } = useAuth();
    const navigate = useNavigate();

    // If the authentication state is still loading, show a loading indicator
    if (authLoading) {
        return (
            <div className="login-container">
                <div className="glass-panel login-card" style={{ margin: 'auto', textAlign: 'center', padding: '2rem' }}>
                    <div className="spinner"></div> {/* You might want to add a spinner CSS or component */}
                    <p>Verifying secure link...</p>
                </div>
            </div>
        );
    }

    // If loading is done but no user is found, the link is invalid or expired
    if (!user) {
        return (
            <div className="login-container">
                <div className="glass-panel login-card" style={{ margin: 'auto', textAlign: 'center', padding: '2rem' }}>
                    <h3 style={{ color: 'var(--text-primary)' }}>Link Expired or Invalid</h3>
                    <p style={{ margin: '1rem 0' }}>The password reset link is invalid or has expired.</p>
                    <Link to="/forgot-password" className="btn-primary" style={{ display: 'inline-block', textDecoration: 'none' }}>
                        Request New Link
                    </Link>
                </div>
            </div>
        );
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            return setError("Passwords do not match");
        }

        setLoading(true);
        setError('');
        setMessage('');

        try {
            const { error } = await updatePassword(password);
            if (error) throw error;
            setMessage('Password updated successfully!');
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-left">
                <div className="brand">
                    <Hexagon size={40} className="brand-icon" />
                    <h1>Dayflow</h1>
                </div>
                <h2>Secure your <br /> <span className="text-gradient">Account</span></h2>
                <div className="footer-copyright">
                    © 2024 Dayflow • HR Management System
                </div>
            </div>

            <div className="login-right">
                <div className="glass-panel login-card">
                    <div className="card-header">
                        <h3>Update Password</h3>
                        <p>Enter your new password below</p>
                    </div>

                    <form onSubmit={handleSubmit} className="login-form">
                        <div className="form-group">
                            <label>New Password</label>
                            <input
                                type="password"
                                className="input-field"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                minLength={6}
                            />
                        </div>

                        <div className="form-group">
                            <label>Confirm Password</label>
                            <input
                                type="password"
                                className="input-field"
                                placeholder="••••••••"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                                minLength={6}
                            />
                        </div>

                        {message && <div className="success-message">{message}</div>}
                        {error && <div className="error-message">{error}</div>}

                        <button type="submit" className="btn-primary" disabled={loading}>
                            {loading ? 'Updating...' : 'Update Password'} <Lock size={18} />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default UpdatePassword;

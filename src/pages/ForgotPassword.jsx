import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Hexagon, ArrowLeft, Mail } from 'lucide-react';
import './Login.css'; // Reusing Login styles

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const { resetPassword } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setMessage('');

        try {
            const { error } = await resetPassword(email);
            if (error) throw error;
            setMessage('Check your email for the password reset link.');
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
                <h2>Recover your <br /> <span className="text-gradient">Access</span></h2>
                <p>Don't worry, it happens to the best of us.</p>

                <div className="footer-copyright">
                    © 2024 Dayflow • HR Management System
                </div>
            </div>

            <div className="login-right">
                <div className="glass-panel login-card">
                    <div className="card-header">
                        <h3>Forgot Password?</h3>
                        <p>Enter your email to receive a reset link</p>
                    </div>

                    <form onSubmit={handleSubmit} className="login-form">
                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                className="input-field"
                                placeholder="you@company.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        {message && <div className="success-message">{message}</div>}
                        {error && <div className="error-message">{error}</div>}

                        <button type="submit" className="btn-primary" disabled={loading}>
                            {loading ? 'Sending...' : 'Send Reset Link'} <Mail size={18} />
                        </button>
                    </form>

                    <div className="card-footer">
                        <Link to="/login" className="back-link">
                            <ArrowLeft size={16} /> Back to Login
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;


import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Hexagon, ArrowRight } from 'lucide-react';
import './Login.css';

const Login = () => {
    const location = useLocation();
    const isSignUp = location.pathname === '/signup';

    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const { signIn, signUp } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        setError('');
        setFullName('');
        setEmail('');
        setPassword('');
    }, [isSignUp]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            if (isSignUp) {
                const { error, data } = await signUp(email, password, fullName);
                if (error) throw error;
                if (data.user && !data.session) {
                    setError('Registration successful! Please check your email to confirm your account.');
                    setLoading(false);
                    return;
                }
                navigate('/dashboard');
            } else {
                const { error } = await signIn(email, password);
                if (error) throw error;
                navigate('/dashboard');
            }
        } catch (err) {
            setError(err.message);
        } finally {
            if (!isSignUp || error) setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-left">
                <div className="brand">
                    <Hexagon size={40} className="brand-icon" />
                    <h1>Dayflow</h1>
                </div>
                <h2>Streamline your <br /> <span className="text-gradient">HR operations</span></h2>
                <p>Manage attendance, leave requests, payroll, and employee data all in one place. Built for modern teams.</p>

                <div className="footer-copyright">
                    © 2024 Dayflow • HR Management System
                </div>
            </div>

            <div className="login-right">
                <div className="glass-panel login-card">
                    <div className="card-header">
                        <h3>{isSignUp ? 'Create Account' : 'Welcome back'}</h3>
                        <p>{isSignUp ? 'Join Dayflow to manage your workspace' : 'Enter your credentials to access your account'}</p>
                    </div>

                    <form onSubmit={handleSubmit} className="login-form">
                        {isSignUp && (
                            <div className="form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    placeholder="John Doe"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    required
                                />
                            </div>
                        )}
                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                className="input-field"
                                placeholder="you@company.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Password</label>
                            <input
                                type="password"
                                className="input-field"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        {!isSignUp && (
                            <div className="forgot-password-link">
                                <Link to="/forgot-password">Forgot Password?</Link>
                            </div>
                        )}

                        {error && <div className={error.includes('successful') ? "success-message" : "error-message"}>{error}</div>}

                        <button type="submit" className="btn-primary" disabled={loading}>
                            {loading ? 'Processing...' : (isSignUp ? 'Sign Up' : 'Sign In')} <ArrowRight size={18} />
                        </button>
                    </form>

                    <div className="card-footer">
                        {isSignUp ? (
                            <p>Already have an account? <Link to="/login">Sign In</Link></p>
                        ) : (
                            <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
                        )}
                    </div>

                    <div className="demo-credentials">
                        <small>Demo Credentials (if mock mode):</small>
                        <small>Admin: admin@dayflow.com</small>
                        <small>Employee: employee@dayflow.com</small>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;

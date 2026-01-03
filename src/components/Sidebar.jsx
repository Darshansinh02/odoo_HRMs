
import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Calendar, ClipboardList, DollarSign, User, LogOut, Hexagon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Sidebar.css';

const Sidebar = () => {
    const { role, signOut, user } = useAuth();

    // Define navigation items
    const navItems = [
        { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
        { path: '/employees', label: 'Employees', icon: <Users size={20} />, adminOnly: true },
        { path: '/attendance', label: 'Attendance', icon: <Calendar size={20} /> },
        { path: '/leaves', label: 'Leave Requests', icon: <ClipboardList size={20} /> },
        { path: '/payroll', label: 'Payroll', icon: <DollarSign size={20} /> },
        { path: '/profile', label: 'My Profile', icon: <User size={20} /> },
    ];

    const filteredItems = navItems.filter(item => !item.adminOnly || role === 'admin');

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="logo-container">
                    <Hexagon className="logo-icon" size={32} />
                    <span className="logo-text">Dayflow</span>
                </div>
                {user && (
                    <div className="user-mini-profile">
                        <div className="avatar-placeholder">{user?.email?.[0]?.toUpperCase() || 'U'}</div>
                        <div className="user-info">
                            <span className="user-name">{user?.email?.split('@')[0] || 'User'}</span>
                            <span className="user-role">{role}</span>
                        </div>
                    </div>
                )}
            </div>

            <nav className="sidebar-nav">
                {filteredItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        {item.icon}
                        <span className="nav-label">{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                <button onClick={signOut} className="logout-btn">
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;

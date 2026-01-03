
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../supabaseClient';
import StatCard from '../components/StatCard';
import { Users, CheckCircle, AlertCircle, DollarSign, Calendar, Clock, FileText, LogIn, LogOut, Timer } from 'lucide-react';

const Dashboard = () => {
    const { user, role } = useAuth();
    const userName = user?.email?.split('@')[0] || 'User';

    // State for Attendance
    const [attendanceToday, setAttendanceToday] = useState(null);
    const [recentLogs, setRecentLogs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [currentTime, setCurrentTime] = useState(new Date());

    // Update clock every minute
    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 60000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        if (user) fetchAttendanceData();
    }, [user]);

    const fetchAttendanceData = async () => {
        try {
            const today = new Date().toISOString().split('T')[0];

            // Fetch Today's Record
            const { data: todayData, error: todayError } = await supabase
                .from('attendance')
                .select('*')
                .eq('user_id', user.id)
                .eq('date', today)
                .maybeSingle();

            if (!todayError) setAttendanceToday(todayData);

            // Fetch Recent Logs (Last 7 days)
            const { data: history, error: historyError } = await supabase
                .from('attendance')
                .select('*')
                .eq('user_id', user.id)
                .order('date', { ascending: false })
                .limit(7);

            if (!historyError) setRecentLogs(history || []);
        } catch (error) {
            console.error("Error fetching attendance:", error);
        }
    };

    const handleCheckIn = async () => {
        if (!user) return;
        setLoading(true);
        try {
            const now = new Date();
            const today = now.toISOString().split('T')[0];
            const timeString = now.toTimeString().split(' ')[0]; // HH:MM:SS

            const newRecord = {
                user_id: user.id,
                date: today,
                check_in: timeString,
                status: 'Present'
            };

            const { data, error } = await supabase
                .from('attendance')
                .insert([newRecord])
                .select()
                .single();

            if (error) throw error;
            setAttendanceToday(data);
            fetchAttendanceData(); // Refresh list
        } catch (error) {
            alert('Error checking in: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleCheckOut = async () => {
        if (!attendanceToday) return;
        setLoading(true);
        try {
            const now = new Date();
            const timeString = now.toTimeString().split(' ')[0]; // HH:MM:SS
            // Reconstruct Date object for calculation
            const checkInTime = new Date(`${attendanceToday.date}T${attendanceToday.check_in}`);
            const durationMs = now - checkInTime;
            const hours = Math.floor(durationMs / 3600000);
            const minutes = Math.floor((durationMs % 3600000) / 60000);
            const durationStr = `${hours}h ${minutes}m`;

            const { error } = await supabase
                .from('attendance')
                .update({
                    check_out: timeString,
                    duration: durationStr
                })
                .eq('id', attendanceToday.id);

            if (error) throw error;
            setAttendanceToday({ ...attendanceToday, check_out: now.toISOString(), duration: durationStr });
            fetchAttendanceData(); // Refresh list
        } catch (error) {
            alert('Error checking out: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    // Calculate live elapsed time for today if checked in but not checked out
    const getLiveDuration = () => {
        if (!attendanceToday?.check_in || attendanceToday?.check_out) return null;
        const start = new Date(`${attendanceToday.date}T${attendanceToday.check_in}`);
        const diff = currentTime - start;
        const hours = Math.floor(diff / 3600000);
        const minutes = Math.floor((diff % 3600000) / 60000);
        return `${hours}h ${minutes}m`;
    };

    // Mock Data for Admin (Preserved)
    const adminStats = [
        { title: 'Total Employees', value: '48', subtext: '4 new this month', trend: 8.5, icon: <Users size={24} />, color: '59, 130, 246' },
        { title: 'Present Today', value: '42', subtext: '87.5% attendance', icon: <CheckCircle size={24} />, color: '16, 185, 129' },
        { title: 'Pending Requests', value: '7', subtext: '5 leave, 2 expense', icon: <AlertCircle size={24} />, color: '245, 158, 11' },
        { title: 'Month Payroll', value: '$284K', subtext: 'Processing on 28th', icon: <DollarSign size={24} />, color: '6, 182, 212' },
    ];

    // Employee Stats updated with real data if available
    const employeeStats = [
        {
            title: 'Today\'s Status',
            value: attendanceToday ? (attendanceToday.check_out ? 'Completed' : 'Working') : 'Not Started',
            subtext: getLiveDuration() || (attendanceToday?.duration ? `Logged: ${attendanceToday.duration}` : 'Check in to start'),
            icon: <Clock size={24} />,
            color: attendanceToday?.check_out ? '16, 185, 129' : (attendanceToday ? '59, 130, 246' : '100, 116, 139')
        },
        { title: 'Attendance', value: '96%', subtext: 'This month', trend: 2, icon: <CheckCircle size={24} />, color: '16, 185, 129' },
        { title: 'Leave Balance', value: '12', subtext: 'Days remaining', icon: <Calendar size={24} />, color: '59, 130, 246' },
        { title: 'Payslip', value: 'Dec', subtext: 'Available for download', icon: <FileText size={24} />, color: '6, 182, 212' },
    ];

    const stats = role === 'admin' ? adminStats : employeeStats;

    return (
        <div className="page-container fade-in">
            <header style={{ marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '0.5rem' }}>
                    Good morning, <span style={{ color: 'var(--primary)' }}>{userName}!</span> 👋
                </h1>
                <p style={{ color: 'var(--text-muted)' }}>Here's an overview of your {role === 'admin' ? "organization's" : "personal"} HR status.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" style={{ marginBottom: '2rem' }}>
                {stats.map((stat, index) => (
                    <StatCard key={index} {...stat} />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content Area */}
                <div className="lg:col-span-2 glass-panel" style={{ padding: '2rem' }}>
                    <h3 style={{ marginBottom: '1.5rem', fontSize: '1.2rem' }}>{role === 'admin' ? 'Quick Actions' : 'My Activity'}</h3>

                    {role === 'admin' ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <QuickAction title="Manage Employees" desc="View and edit employee records" icon={<Users />} />
                            <QuickAction title="View Attendance" desc="Check today's attendance" icon={<Clock />} />
                            <QuickAction title="Leave Approvals" desc="7 pending requests" icon={<Calendar />} highlight />
                            <QuickAction title="Run Payroll" desc="Process monthly salaries" icon={<DollarSign />} />
                        </div>
                    ) : (
                        <div>
                            {/* Check In/Out Widget */}
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                background: 'rgba(255,255,255,0.03)',
                                padding: '1.5rem',
                                borderRadius: '12px',
                                marginBottom: '2rem',
                                border: '1px solid var(--border-color)'
                            }}>
                                <div>
                                    <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>
                                        {attendanceToday ? (attendanceToday.check_out ? "You are checked out" : "You are checked in") : "You haven't checked in yet"}
                                    </h4>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                        {attendanceToday?.check_in && `Started at ${new Date(attendanceToday.check_in).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`}
                                        {attendanceToday?.check_out && ` • Ended at ${new Date(attendanceToday.check_out).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`}
                                    </p>
                                </div>

                                {!attendanceToday ? (
                                    <button
                                        onClick={handleCheckIn}
                                        disabled={loading}
                                        className="btn-primary"
                                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem' }}
                                    >
                                        <LogIn size={20} /> {loading ? 'Processing...' : 'Check In'}
                                    </button>
                                ) : !attendanceToday.check_out ? (
                                    <button
                                        onClick={handleCheckOut}
                                        disabled={loading}
                                        className="btn-primary" // Could make this red/warning style
                                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', background: 'var(--warning)' }} // Example custom color
                                    >
                                        <LogOut size={20} /> {loading ? 'Processing...' : 'Check Out'}
                                    </button>
                                ) : (
                                    <button disabled style={{ opacity: 0.6, cursor: 'not-allowed', padding: '0.75rem 1.5rem' }} className="btn-primary">
                                        <CheckCircle size={20} /> Completed
                                    </button>
                                )}
                            </div>

                            {/* Weekly Attendance Table */}
                            <h4 style={{ marginBottom: '1rem', fontSize: '1rem', color: 'var(--text-muted)' }}>Recent History (7 Days)</h4>
                            <div style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                                    <thead>
                                        <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-color)' }}>
                                            <th style={{ padding: '0.75rem', color: 'var(--text-muted)' }}>Date</th>
                                            <th style={{ padding: '0.75rem', color: 'var(--text-muted)' }}>In</th>
                                            <th style={{ padding: '0.75rem', color: 'var(--text-muted)' }}>Out</th>
                                            <th style={{ padding: '0.75rem', color: 'var(--text-muted)' }}>Duration</th>
                                            <th style={{ padding: '0.75rem', color: 'var(--text-muted)' }}>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {recentLogs.length > 0 ? recentLogs.map((log, i) => (
                                            <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                                <td style={{ padding: '0.75rem' }}>{new Date(log.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</td>
                                                <td style={{ padding: '0.75rem' }}>{log.check_in ? log.check_in.substring(0, 5) : '--'}</td>
                                                <td style={{ padding: '0.75rem' }}>{log.check_out ? log.check_out.substring(0, 5) : '--'}</td>
                                                <td style={{ padding: '0.75rem', fontFamily: 'monospace' }}>{log.duration || '--'}</td>
                                                <td style={{ padding: '0.75rem' }}>
                                                    <span style={{
                                                        background: 'rgba(16, 185, 129, 0.1)',
                                                        color: 'var(--success)',
                                                        padding: '2px 8px',
                                                        borderRadius: '12px',
                                                        fontSize: '0.75rem'
                                                    }}>
                                                        {log.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        )) : (
                                            <tr>
                                                <td colSpan="5" style={{ padding: '1rem', textAlign: 'center', color: 'var(--text-muted)' }}>No recent records found.</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>

                {/* Side Content Area */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <h3 style={{ marginBottom: '1.5rem', fontSize: '1.2rem' }}>
                        {role === 'admin' ? 'Employees on Leave' : 'Team Members on Leave'}
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <LeaveItem name="Emily Davis" date="Jan 10 - Jan 12" />
                        <LeaveItem name="Michael Chen" date="Jan 11" />
                        <LeaveItem name="Sarah Wilson" date="Jan 10 - Jan 15" />
                    </div>
                </div>
            </div>
        </div>
    );
};

// Sub-components for local use
const QuickAction = ({ title, desc, icon, highlight }) => (
    <button className={`glass-panel`} style={{
        padding: '1.5rem',
        textAlign: 'left',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        background: highlight ? 'rgba(6, 182, 212, 0.1)' : 'var(--bg-card-glass)',
        border: highlight ? '1px solid var(--primary)' : 'var(--glass-border)',
        cursor: 'pointer'
    }}>
        <div style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
            {icon}
        </div>
        <div>
            <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>{title}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{desc}</div>
        </div>
    </button>
);

const LeaveItem = ({ name, date }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem', borderRadius: '8px', background: 'rgba(255,255,255,0.02)' }}>
        <div style={{
            width: '40px', height: '40px', borderRadius: '50%',
            background: '#334155', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '0.8rem', fontWeight: 'bold'
        }}>
            {name.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
            <div style={{ fontSize: '0.9rem', fontWeight: '500' }}>{name}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{date}</div>
        </div>
    </div>
);

export default Dashboard;

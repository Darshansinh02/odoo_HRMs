
import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../supabaseClient';
import StatCard from '../components/StatCard';
import { Users, CheckCircle, AlertCircle, DollarSign, Calendar, Clock, FileText } from 'lucide-react';

const Dashboard = () => {
    const { user, role } = useAuth();
    const userName = user?.email?.split('@')[0] || 'User';
    const [totalEmployees, setTotalEmployees] = useState('...');
    const [presentCount, setPresentCount] = useState('...');
    const [pendingRequests, setPendingRequests] = useState('...');
    const [employeesOnLeave, setEmployeesOnLeave] = useState([]);

    useEffect(() => {
        if (role === 'admin') {
            fetchStats();
        }
    }, [role]);

    const fetchStats = async () => {
        try {
            // Get Total Count
            const { count: total, error: totalError } = await supabase
                .from('profiles')
                .select('*', { count: 'exact', head: true });

            if (totalError) throw totalError;
            setTotalEmployees(total);

            // Get Present/Active Count
            // Assuming 'status' column exists and 'Active' or 'Present' means present
            const { count: present, error: presentError } = await supabase
                .from('profiles')
                .select('*', { count: 'exact', head: true })
                .in('status', ['Present', 'Active', 'present', 'active']); // varying case coverage

            if (!presentError) {
                setPresentCount(present);
            }

            // Get Pending Leave Requests Count
            // Note: If leave_requests table doesn't exist yet, this will error safely to catch block
            const { count: pending, error: pendingError } = await supabase
                .from('leave_requests')
                .select('*', { count: 'exact', head: true })
                .eq('status', 'Pending');

            if (!pendingError) setPendingRequests(pending);
            else setPendingRequests(0); // Assume 0 if error (table missing or other issue)

            // Get Employees On Leave
            const { data: onLeave, error: onLeaveError } = await supabase
                .from('profiles')
                .select('full_name, status') // Select relevant fields
                .eq('status', 'On Leave')
                .limit(5);

            if (!onLeaveError) setEmployeesOnLeave(onLeave || []);

        } catch (error) {
            console.error('Error fetching dashboard stats:', error);
            // Fallbacks
            if (totalEmployees === '...') setTotalEmployees('48');
            if (presentCount === '...') setPresentCount('42');
            if (pendingRequests === '...') setPendingRequests('0');
        }
    };

    // Mock Data for Admin (Active)
    const adminStats = [
        { title: 'Total Employees', value: totalEmployees, subtext: 'Registered members', trend: 0, icon: <Users size={24} />, color: '59, 130, 246' }, // Blue
        { title: 'Present Today', value: presentCount, subtext: 'Based on status', icon: <CheckCircle size={24} />, color: '16, 185, 129' }, // Green
        { title: 'Pending Requests', value: pendingRequests, subtext: 'Leave Approvals', icon: <AlertCircle size={24} />, color: '245, 158, 11' }, // Orange
        { title: 'Month Payroll', value: '$284K', subtext: 'Processing on 28th', icon: <DollarSign size={24} />, color: '6, 182, 212' }, // Cyan
    ];

    // Mock Data for Employee
    const employeeStats = [
        { title: 'Attendance', value: '96%', subtext: 'This month', trend: 2, icon: <CheckCircle size={24} />, color: '16, 185, 129' },
        { title: 'Leave Balance', value: '12', subtext: 'Days remaining', icon: <Calendar size={24} />, color: '59, 130, 246' },
        { title: 'Next Holiday', value: 'Jan 26', subtext: 'Republic Day', icon: <Clock size={24} />, color: '245, 158, 11' },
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
                    <h3 style={{ marginBottom: '1.5rem', fontSize: '1.2rem' }}>{role === 'admin' ? 'Quick Actions' : 'Recent Activity'}</h3>

                    {role === 'admin' ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <QuickAction title="Manage Employees" desc="View and edit employee records" icon={<Users />} />
                            <QuickAction title="View Attendance" desc="Check today's attendance" icon={<Clock />} />
                            <QuickAction
                                title="Leave Approvals"
                                desc={`${pendingRequests} pending requests`}
                                icon={<Calendar />}
                                highlight={pendingRequests > 0}
                            />
                            <QuickAction title="Run Payroll" desc="Process monthly salaries" icon={<DollarSign />} />
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <ActivityItem time="Today, 09:02 AM" text="You checked in" />
                            <ActivityItem time="Yesterday" text="Leave request approved" type="success" />
                            <ActivityItem time="Jan 10" text="Salary credited" type="info" />
                        </div>
                    )}
                </div>

                {/* Side Content Area */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <h3 style={{ marginBottom: '1.5rem', fontSize: '1.2rem' }}>
                        {role === 'admin' ? 'Employees on Leave' : 'Team Members on Leave'}
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {employeesOnLeave.length > 0 ? (
                            employeesOnLeave.map((emp, i) => (
                                <LeaveItem key={i} name={emp.full_name} date="On Leave" />
                            ))
                        ) : (
                            <p style={{ color: 'var(--text-muted)' }}>No employees currently on leave.</p>
                        )}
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

const ActivityItem = ({ time, text, type }) => (
    <div style={{ display: 'flex', gap: '1rem', padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ minWidth: '100px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>{time}</div>
        <div style={{ fontWeight: '500' }}>{text}</div>
    </div>
);

export default Dashboard;

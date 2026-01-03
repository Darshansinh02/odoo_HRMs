
import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle, XCircle, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../supabaseClient';

const Leaves = () => {
    const { role, user } = useAuth();
    const [activeTab, setActiveTab] = useState('all'); // all, pending, approved, rejected
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        leaveType: 'Paid Leave',
        startDate: '',
        endDate: '',
        reason: ''
    });

    useEffect(() => {
        fetchRequests();
    }, [user, role]);

    const fetchRequests = async () => {
        try {
            setLoading(true);
            let query = supabase
                .from('leave_requests')
                .select(`
                    *,
                    profiles:user_id (full_name, email, role)
                `)
                .order('created_at', { ascending: false });

            // If not admin, only fetch own requests
            if (role !== 'admin') {
                query = query.eq('user_id', user.id);
            }

            const { data, error } = await query;

            if (error) throw error;
            setRequests(data || []);
        } catch (error) {
            console.error('Error fetching leaves:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateStatus = async (id, newStatus) => {
        try {
            const { error } = await supabase
                .from('leave_requests')
                .update({ status: newStatus })
                .eq('id', id);

            if (error) throw error;

            // Optimistic update
            setRequests(prev => prev.map(req =>
                req.id === id ? { ...req, status: newStatus } : req
            ));
        } catch (error) {
            alert('Error updating status');
            console.error(error);
        }
    };

    const handleSubmitRequest = async (e) => {
        e.preventDefault();
        try {
            const { error } = await supabase.from('leave_requests').insert({
                user_id: user.id,
                start_date: formData.startDate,
                end_date: formData.endDate,
                leave_type: formData.leaveType,
                reason: formData.reason,
                status: 'Pending'
            });

            if (error) throw error;

            setIsModalOpen(false);
            setFormData({ leaveType: 'Paid Leave', startDate: '', endDate: '', reason: '' }); // Reset
            fetchRequests(); // Refresh list

        } catch (error) {
            alert('Error creating leave request: ' + error.message);
        }
    };

    // Filter logic
    const filteredRequests = requests.filter(req => {
        if (activeTab === 'all') return true;
        return req.status.toLowerCase() === activeTab;
    });

    const pendingCount = requests.filter(r => r.status === 'Pending').length;
    const approvedCount = requests.filter(r => r.status === 'Approved').length;
    const rejectedCount = requests.filter(r => r.status === 'Rejected').length;

    return (
        <div className="page-container fade-in" style={{ position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ marginBottom: '0.5rem' }}>Leave Management</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Review and manage employee leave requests</p>
                </div>
                {role !== 'admin' && (
                    <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
                        + Request Leave
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4" style={{ marginBottom: '2rem' }}>
                <StatsBox title="Pending Requests" value={pendingCount} sub="Awaiting approval" icon={<Clock />} color="warning" />
                <StatsBox title="Approved" value={approvedCount} sub="All time" icon={<CheckCircle />} color="success" />
                <StatsBox title="Rejected" value={rejectedCount} sub="All time" icon={<XCircle />} color="danger" />
                <StatsBox title="Total" value={requests.length} sub="Requests found" icon={<Calendar />} color="primary" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
                    <h3 style={{ marginBottom: '1.5rem' }}>Filter Requests</h3>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {['All', 'Pending', 'Approved', 'Rejected'].map(status => (
                            <button
                                key={status}
                                className={`btn-filter ${activeTab === status.toLowerCase() ? 'active' : ''}`}
                                onClick={() => setActiveTab(status.toLowerCase())}
                                style={{
                                    padding: '0.5rem 1rem',
                                    borderRadius: '8px',
                                    border: '1px solid var(--border-color)',
                                    background: activeTab === status.toLowerCase() ? 'var(--primary)' : 'transparent',
                                    color: activeTab === status.toLowerCase() ? 'white' : 'var(--text-muted)',
                                    cursor: 'pointer'
                                }}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem', gridColumn: '1 / -1' }}>
                    {/* Simplified for layout */}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Balance Section (Mock for now, could be dynamic later) */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <h3 style={{ marginBottom: '1.5rem' }}>Your Leave Balance</h3>
                    <BalanceItem type="Paid Leave" used="0" total="20" color="primary" />
                    <BalanceItem type="Sick Leave" used="0" total="10" color="info" />
                    <BalanceItem type="Unpaid Leave" used="0" total="5" color="text-muted" />
                </div>

                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <h3 style={{ marginBottom: '1.5rem' }}>{activeTab === 'all' ? 'All Requests' : `${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Requests`}</h3>

                    {loading ? (
                        <p>Loading requests...</p>
                    ) : filteredRequests.length === 0 ? (
                        <p style={{ color: 'var(--text-muted)' }}>No requests found.</p>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {filteredRequests.map(req => (
                                <RequestCard
                                    key={req.id}
                                    id={req.id}
                                    name={req.profiles?.full_name || req.profiles?.email || 'Unknown User'}
                                    role={req.profiles?.role || 'Employee'}
                                    type={req.leave_type}
                                    date={`${req.start_date} — ${req.end_date}`}
                                    reason={req.reason}
                                    status={req.status}
                                    isAdmin={role === 'admin'}
                                    onUpdate={handleUpdateStatus}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    background: 'rgba(0,0,0,0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center',
                    zIndex: 1000, backdropFilter: 'blur(5px)'
                }}>
                    <div className="glass-panel fade-in" style={{ padding: '2rem', width: '100%', maxWidth: '500px', background: 'var(--bg-card)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3>Request Leave</h3>
                            <button onClick={() => setIsModalOpen(false)} style={{ background: 'transparent', color: 'var(--text-muted)' }}>
                                <XCircle />
                            </button>
                        </div>

                        <form onSubmit={handleSubmitRequest}>
                            <div className="form-group" style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Leave Type</label>
                                <select
                                    className="input-field"
                                    value={formData.leaveType}
                                    onChange={e => setFormData({ ...formData, leaveType: e.target.value })}
                                >
                                    <option>Paid Leave</option>
                                    <option>Sick Leave</option>
                                    <option>Unpaid Leave</option>
                                </select>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>From</label>
                                    <input
                                        type="date"
                                        required
                                        className="input-field"
                                        value={formData.startDate}
                                        onChange={e => setFormData({ ...formData, startDate: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>To</label>
                                    <input
                                        type="date"
                                        required
                                        className="input-field"
                                        value={formData.endDate}
                                        onChange={e => setFormData({ ...formData, endDate: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Reason</label>
                                <textarea
                                    required
                                    className="input-field"
                                    rows="3"
                                    placeholder="Briefly describe the reason for leave..."
                                    value={formData.reason}
                                    onChange={e => setFormData({ ...formData, reason: e.target.value })}
                                ></textarea>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                                <button type="button" onClick={() => setIsModalOpen(false)} className="btn-filter" style={{ padding: '0.75rem 1.5rem', background: 'transparent', border: '1px solid var(--border-color)', color: 'white' }}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn-primary">
                                    Submit Request
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

const StatsBox = ({ title, value, sub, icon, color }) => (
    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{title}</div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{value}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{sub}</div>
        </div>
        <div style={{ padding: '0.75rem', borderRadius: '12px', background: `var(--${color === 'blue' ? 'primary' : color}, #333)`, color: 'white' }}>
            {icon}
        </div>
    </div>
);

const BalanceItem = ({ type, used, total, color }) => (
    <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
            <span>{type}</span>
            <span style={{ color: 'var(--text-muted)' }}>{used} / {total} used</span>
        </div>
        <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ width: `${(used / total) * 100}%`, height: '100%', background: 'var(--primary)', borderRadius: '4px' }}></div>
        </div>
    </div>
);

const RequestCard = ({ id, name, type, date, reason, status, isAdmin, onUpdate }) => (
    <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontWeight: '600' }}>{name}</span>
            <span style={{
                fontSize: '0.75rem', padding: '0.25rem 0.75rem', borderRadius: '100px',
                background: status === 'Pending' ? 'rgba(245, 158, 11, 0.1)' : status === 'Approved' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                color: status === 'Pending' ? 'var(--warning)' : status === 'Approved' ? 'var(--success)' : 'var(--danger)'
            }}>{status}</span>
        </div>
        <div style={{ fontSize: '0.8rem', background: '#334155', display: 'inline-block', padding: '0.2rem 0.5rem', borderRadius: '4px', marginBottom: '0.5rem' }}>{type}</div>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{date}</div>
        <p style={{ fontSize: '0.9rem', background: 'rgba(0,0,0,0.2)', padding: '0.5rem', borderRadius: '4px' }}>{reason}</p>

        {isAdmin && status === 'Pending' && (
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                <button
                    onClick={() => onUpdate(id, 'Approved')}
                    className="btn-primary"
                    style={{ padding: '0.5rem 1rem', background: 'var(--success)', fontSize: '0.9rem' }}
                >
                    Approve
                </button>
                <button
                    onClick={() => onUpdate(id, 'Rejected')}
                    className="btn-primary"
                    style={{ padding: '0.5rem 1rem', background: 'var(--danger)', fontSize: '0.9rem' }}
                >
                    Reject
                </button>
            </div>
        )}
    </div>
);

export default Leaves;

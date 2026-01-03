import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

const Attendance = () => {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRecords = async () => {
            try {
                const { data, error } = await supabase
                    .from('attendance')
                    .select('*')
                    .order('date', { ascending: false });

                if (data) setRecords(data);
            } catch (err) {
                console.error('Error fetching attendance:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchRecords();
    }, []);

    return (
        <div className="page-container fade-in">
            <h1 style={{ marginBottom: '0.5rem' }}>Attendance</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Monitor and manage employee attendance</p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4" style={{ marginBottom: '2rem' }}>
                <StatsCard title="Present Today" value="42" sub="Out of 48 employees" color="success" />
                <StatsCard title="On Leave" value="4" sub="Approved leave" color="blue" />
                <StatsCard title="Late Arrivals" value="3" sub="After 9:30 AM" color="warning" />
                <StatsCard title="Avg Attendance" value="91%" sub="This month" color="primary" trend="+3%" />
            </div>

            <div className="glass-panel" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                    <h3>Attendance Records</h3>
                    <div className="check-box" style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '0.25rem' }}>
                        <button className="btn-filter active" style={{ padding: '0.5rem 1rem', background: 'var(--bg-card)', borderRadius: '6px', color: 'white' }}>All</button>
                    </div>
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', color: 'var(--text-muted)' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left' }}>
                                <th style={{ padding: '1rem', color: 'var(--text-main)' }}>Date</th>
                                <th style={{ padding: '1rem', color: 'var(--text-main)' }}>Check In</th>
                                <th style={{ padding: '1rem', color: 'var(--text-main)' }}>Check Out</th>
                                <th style={{ padding: '1rem', color: 'var(--text-main)' }}>Duration</th>
                                <th style={{ padding: '1rem', color: 'var(--text-main)' }}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="5" style={{ padding: '2rem', textAlign: 'center' }}>Loading records...</td></tr>
                            ) : records.length === 0 ? (
                                <tr><td colSpan="5" style={{ padding: '2rem', textAlign: 'center' }}>No attendance records found.</td></tr>
                            ) : (
                                records.map((rec, i) => (
                                    <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                        <td style={{ padding: '1rem', color: 'var(--text-main)', fontWeight: '500' }}>
                                            {new Date(rec.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            {rec.check_in ? new Date(rec.check_in).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--'}
                                        </td>
                                        <td style={{ padding: '1rem' }}>
                                            {rec.check_out ? new Date(rec.check_out).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--'}
                                        </td>
                                        <td style={{ padding: '1rem', fontFamily: 'monospace' }}>{rec.duration || '--'}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{
                                                padding: '0.25rem 0.75rem',
                                                borderRadius: '100px',
                                                fontSize: '0.75rem',
                                                background: rec.status === 'Present' ? 'rgba(16, 185, 129, 0.1)' :
                                                    rec.status === 'Half Day' ? 'rgba(245, 158, 11, 0.1)' :
                                                        'rgba(239, 68, 68, 0.1)',
                                                color: rec.status === 'Present' ? 'var(--success)' :
                                                    rec.status === 'Half Day' ? 'var(--warning)' :
                                                        'var(--danger)'
                                            }}>
                                                {rec.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const StatsCard = ({ title, value, sub, color, trend }) => (
    <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{title}</div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', margin: '0.5rem 0' }}>{value}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {trend && <span style={{ color: 'var(--success)', marginRight: '0.5rem' }}>{trend}</span>}
                    {sub}
                </div>
            </div>
            <div style={{
                height: '40px', width: '40px', borderRadius: '10px',
                background: `var(--${color}, var(--primary))`, opacity: 0.1
            }}></div>
        </div>
    </div>
);

export default Attendance;

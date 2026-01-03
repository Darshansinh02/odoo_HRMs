
import React from 'react';

const Attendance = () => {
    // Mock Data
    const records = [
        { date: 'Wed, Jan 10', checkIn: '09:02 AM', checkOut: '06:15 PM', status: 'Present', duration: '9.2h' },
        { date: 'Tue, Jan 9', checkIn: '08:55 AM', checkOut: '05:45 PM', status: 'Present', duration: '8.8h' },
        { date: 'Mon, Jan 8', checkIn: '09:30 AM', checkOut: '01:30 PM', status: 'Half Day', duration: '4.0h' },
        { date: 'Fri, Jan 5', checkIn: '09:05 AM', checkOut: '06:00 PM', status: 'Present', duration: '8.9h' },
        { date: 'Thu, Jan 4', checkIn: '--', checkOut: '--', status: 'Absent', duration: '0h' },
    ];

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
                        <button className="btn-filter active" style={{ padding: '0.5rem 1rem', background: 'var(--bg-card)', borderRadius: '6px', color: 'white' }}>Daily</button>
                        <button className="btn-filter" style={{ padding: '0.5rem 1rem', background: 'transparent', color: 'var(--text-muted)' }}>Weekly</button>
                    </div>
                </div>

                <table style={{ width: '100%', borderCollapse: 'collapse', color: 'var(--text-muted)' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left' }}>
                            <th style={{ padding: '1rem', color: 'var(--text-main)' }}>Date</th>
                            <th style={{ padding: '1rem', color: 'var(--text-main)' }}>Check In</th>
                            <th style={{ padding: '1rem', color: 'var(--text-main)' }}>Check Out</th>
                            <th style={{ padding: '1rem', color: 'var(--text-main)' }}>Hours Worked</th>
                            <th style={{ padding: '1rem', color: 'var(--text-main)' }}>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {records.map((rec, i) => (
                            <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                <td style={{ padding: '1rem', color: 'var(--text-main)', fontWeight: '500' }}>{rec.date}</td>
                                <td style={{ padding: '1rem' }}>{rec.checkIn}</td>
                                <td style={{ padding: '1rem' }}>{rec.checkOut}</td>
                                <td style={{ padding: '1rem' }}>{rec.duration}</td>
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
                        ))}
                    </tbody>
                </table>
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

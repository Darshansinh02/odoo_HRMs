
import React from 'react';

const StatCard = ({ title, value, subtext, icon, trend, color }) => {
    return (
        <div className="glass-panel stat-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', position: 'relative', overflow: 'hidden' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <h4 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>{title}</h4>
                    <span style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--text-main)' }}>{value}</span>
                </div>
                <div style={{
                    padding: '0.75rem',
                    borderRadius: '12px',
                    background: `rgba(${color}, 0.1)`,
                    color: `rgb(${color})`
                }}>
                    {icon}
                </div>
            </div>

            {subtext && (
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    {trend && (
                        <span style={{
                            color: trend > 0 ? 'var(--success)' : 'var(--danger)',
                            fontWeight: '600'
                        }}>
                            {trend > 0 ? '+' : ''}{trend}%
                        </span>
                    )}
                    <span>{subtext}</span>
                </div>
            )}
        </div>
    );
};

export default StatCard;

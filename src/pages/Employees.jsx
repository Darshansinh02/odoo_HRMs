import React, { useState, useEffect } from 'react';
import { Plus, Search, Plane } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';

const Employees = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*');

            if (error) throw error;
            setEmployees(data || []);
        } catch (error) {
            console.error('Error fetching employees:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredEmployees = employees.filter(emp =>
        (emp.full_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (emp.role || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getStatusColor = (status) => {
        const s = (status || 'active').toLowerCase();
        if (s === 'present' || s === 'active') return 'var(--success)';
        if (s === 'on leave') return '#3b82f6';
        return 'var(--text-muted)'; // Default gray for others
    };

    return (
        <div className="page-container fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1 style={{ marginBottom: '0.5rem' }}>Employees</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Manage and view all employee records</p>
                </div>
                <button className="btn-primary">
                    <Plus size={18} /> Add Employee
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4" style={{ marginBottom: '2rem' }}>
                <StatBox label="Total Employees" value={employees.length} icon="👥" />
                <StatBox label="Active" value={employees.filter(e => (e.status || 'Active') === 'Active').length} icon="🟢" />
                <StatBox label="On Leave" value={employees.filter(e => e.status === 'On Leave').length} icon="✈️" />
                <StatBox label="Absent" value={employees.filter(e => e.status === 'Absent').length} icon="⚠️" />
            </div>

            {/* Search */}
            <div className="glass-panel" style={{ padding: '1rem', marginBottom: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
                <div style={{ position: 'relative', width: '300px' }}>
                    <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                        type="text"
                        placeholder="Search employees..."
                        className="input-field"
                        style={{ paddingLeft: '2.5rem' }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {loading ? (
                    <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>Loading...</div>
                ) : filteredEmployees.map(emp => (
                    <div
                        key={emp.id}
                        className="glass-panel"
                        style={{
                            position: 'relative',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            border: '1px solid var(--border-color)',
                            padding: '1.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center'
                        }}
                        onClick={() => navigate(`/employees/${emp.id}`)}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-4px)';
                            e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(0, 0, 0, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                        }}
                    >
                        {/* Status Dot */}
                        <div style={{
                            position: 'absolute',
                            top: '1rem',
                            right: '1rem',
                            width: '12px',
                            height: '12px',
                            borderRadius: '50%',
                            background: getStatusColor(emp.status),
                            border: '2px solid var(--bg-card)',
                            boxShadow: '0 0 5px rgba(0,0,0,0.5)'
                        }} title={emp.status || 'Active'} />

                        {/* Avatar Box */}
                        <div style={{
                            width: '90px',
                            height: '90px',
                            marginBottom: '1rem',
                            background: 'var(--bg-dark)',
                            border: '1px solid var(--border-color)',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            overflow: 'hidden'
                        }}>
                            {emp.avatar_url ? (
                                <img src={emp.avatar_url} alt={emp.full_name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : (
                                <div style={{
                                    width: '100%', height: '100%',
                                    background: 'linear-gradient(135deg, var(--primary), #3b82f6)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: '2rem', fontWeight: 'bold', color: 'white'
                                }}>
                                    {(emp.full_name || emp.email || 'U')[0].toUpperCase()}
                                </div>
                            )}
                        </div>

                        {/* Info */}
                        <h3 style={{ marginBottom: '0.25rem', fontSize: '1.1rem', textAlign: 'center' }}>
                            {emp.full_name || 'Unknown'}
                        </h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>
                            {emp.role || 'Employee'}
                        </p>
                    </div>
                ))}
            </div>
            {/* Empty State */}
            {!loading && filteredEmployees.length === 0 && (
                <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                    No employees found matching your search.
                </div>
            )}
        </div>
    );
};

const StatBox = ({ label, value, icon }) => (
    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{label}</div>
            <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>{value}</div>
        </div>
        <div style={{ fontSize: '1.5rem', background: 'rgba(255,255,255,0.05)', padding: '0.75rem', borderRadius: '12px' }}>{icon}</div>
    </div>
);

export default Employees;

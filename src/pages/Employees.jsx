
import React, { useEffect, useState } from 'react';
import { Plus, Search, MoreVertical } from 'lucide-react';

const Employees = () => {
    // Mock Data
    const [employees] = useState([
        { id: 'EMP001', name: 'Sarah Johnson', role: 'HR Director', department: 'Human Resources', email: 'sarah@dayflow.com', phone: '+1 (555) 123-4567', status: 'Active' },
        { id: 'EMP002', name: 'John Smith', role: 'Software Developer', department: 'Engineering', email: 'john@dayflow.com', phone: '+1 (555) 987-6543', status: 'Active' },
        { id: 'EMP003', name: 'Emily Davis', role: 'Marketing Manager', department: 'Marketing', email: 'emily@dayflow.com', phone: '+1 (555) 456-7890', status: 'On Leave' },
        { id: 'EMP004', name: 'Michael Chen', role: 'Sales Representative', department: 'Sales', email: 'michael@dayflow.com', phone: '+1 (555) 234-5678', status: 'Active' },
        { id: 'EMP005', name: 'Jessica Williams', role: 'Senior Developer', department: 'Engineering', email: 'jessica@dayflow.com', phone: '+1 (555) 876-5432', status: 'Active' },
        { id: 'EMP006', name: 'David Brown', role: 'Financial Analyst', department: 'Finance', email: 'david@dayflow.com', phone: '+1 (555) 345-6789', status: 'Active' },
    ]);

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

            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4" style={{ marginBottom: '2rem' }}>
                <StatBox label="Total Employees" value="6" icon="👥" />
                <StatBox label="Active" value="5" icon="🟢" />
                <StatBox label="On Leave" value="1" icon="🏖️" />
                <StatBox label="Departments" value="5" icon="🏢" />
            </div>

            {/* Filter and Search */}
            <div className="glass-panel" style={{ padding: '1rem', marginBottom: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
                <div style={{ position: 'relative', width: '300px' }}>
                    <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input type="text" placeholder="Search employees..." className="input-field" style={{ paddingLeft: '2.5rem' }} />
                </div>
            </div>

            {/* Employee Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {employees.map(emp => (
                    <div key={emp.id} className="glass-panel" style={{ padding: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                            <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), #3b82f6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.2rem' }}>
                                {emp.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <button style={{ background: 'transparent', color: 'var(--text-muted)' }}><MoreVertical size={18} /></button>
                        </div>
                        <h3 style={{ marginBottom: '0.25rem' }}>{emp.name}</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>{emp.role}</p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>🏢 {emp.department}</div>
                            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>✉️ {emp.email}</div>
                            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>📞 {emp.phone}</div>
                        </div>

                        <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>ID: {emp.id}</span>
                            <span style={{
                                padding: '0.25rem 0.75rem',
                                borderRadius: '100px',
                                fontSize: '0.75rem',
                                background: emp.status === 'Active' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(59, 130, 246, 0.1)',
                                color: emp.status === 'Active' ? 'var(--success)' : '#3b82f6'
                            }}>
                                {emp.status}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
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

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, MapPin, Calendar, Briefcase, Building } from 'lucide-react';
import { supabase } from '../supabaseClient';

const EmployeeDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchEmployee();
    }, [id]);

    const fetchEmployee = async () => {
        try {
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', id)
                .single();

            if (error) throw error;
            setEmployee(data);
        } catch (error) {
            console.error('Error fetching employee details:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="page-container" style={{ textAlign: 'center', marginTop: '4rem' }}>Loading...</div>;

    if (!employee) {
        return (
            <div className="page-container">
                <div style={{ textAlign: 'center', marginTop: '4rem' }}>
                    <h2>Employee not found</h2>
                    <button className="btn-primary" onClick={() => navigate('/employees')} style={{ marginTop: '1rem' }}>
                        Back to List
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="page-container fade-in">
            <button
                onClick={() => navigate('/employees')}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', marginBottom: '2rem', background: 'none' }}
            >
                <ArrowLeft size={18} /> Back to Employees
            </button>

            <div className="glass-panel" style={{ maxWidth: '800px', margin: '0 auto', overflow: 'hidden' }}>
                <div style={{ padding: '2rem', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{
                        width: '80px', height: '80px', borderRadius: '50%',
                        background: 'linear-gradient(135deg, var(--primary), #3b82f6)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '2rem', fontWeight: 'bold',
                        overflow: 'hidden'
                    }}>
                        {employee.avatar_url ? (
                            <img src={employee.avatar_url} alt={employee.full_name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                            (employee.full_name || employee.email || 'U')[0].toUpperCase()
                        )}
                    </div>
                    <div>
                        <h1 style={{ marginBottom: '0.25rem' }}>{employee.full_name}</h1>
                        <p style={{ color: 'var(--text-muted)' }}>{employee.role}</p>
                    </div>
                    <div style={{ marginLeft: 'auto' }}>
                        <span style={{
                            padding: '0.5rem 1rem',
                            borderRadius: '100px',
                            background: employee.status === 'Present' ? 'rgba(16, 185, 129, 0.1)' :
                                employee.status === 'On Leave' ? 'rgba(59, 130, 246, 0.1)' :
                                    'rgba(245, 158, 11, 0.1)', // Absent
                            color: employee.status === 'Present' ? 'var(--success)' :
                                employee.status === 'On Leave' ? '#3b82f6' :
                                    'var(--warning)'
                        }}>
                            {employee.status || 'Active'}
                        </span>
                    </div>
                </div>

                <div style={{ padding: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>

                    <div className="detail-section">
                        <h3 style={{ marginBottom: '1rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Briefcase size={18} /> Professional Details
                        </h3>
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            <DetailRow label="Department" value={employee.department} icon={<Building size={16} />} />
                            <DetailRow label="Role" value={employee.role} icon={<Briefcase size={16} />} />
                            <DetailRow label="Employee ID" value={employee.employee_id || employee.id} />
                            <DetailRow label="Date Joined" value={employee.created_at ? new Date(employee.created_at).toLocaleDateString() : 'N/A'} icon={<Calendar size={16} />} />
                        </div>
                    </div>

                    <div className="detail-section">
                        <h3 style={{ marginBottom: '1rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <MapPin size={18} /> Contact Information
                        </h3>
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            <DetailRow label="Email" value={employee.email} icon={<Mail size={16} />} />
                            <DetailRow label="Phone" value={employee.phone} icon={<Phone size={16} />} />
                            <DetailRow label="Location" value={employee.address} icon={<MapPin size={16} />} />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

const DetailRow = ({ label, value, icon }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {icon} {label}
        </span>
        <span style={{ fontSize: '1rem' }}>{value || '---'}</span>
    </div>
);

export default EmployeeDetail;

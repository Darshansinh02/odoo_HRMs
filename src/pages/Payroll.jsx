
import React, { useEffect, useState } from 'react';
import { DollarSign, Download, FileText } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../supabaseClient';
import jsPDF from 'jspdf';

const Payroll = () => {
    const { role, user } = useAuth();
    const [payrolls, setPayrolls] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPayroll();
    }, [user, role]);

    const fetchPayroll = async () => {
        try {
            setLoading(true);
            let query = supabase
                .from('payroll')
                .select(`
                    *,
                    profiles:user_id (full_name, email, role, department)
                `)
                .order('created_at', { ascending: false });

            if (role !== 'admin') {
                query = query.eq('user_id', user.id);
            }

            const { data, error } = await query;
            if (error) throw error;
            setPayrolls(data || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDownload = (item) => {
        const doc = new jsPDF();

        // --- Header ---
        doc.setFillColor(6, 182, 212); // Cyan primary
        doc.rect(0, 0, 210, 40, 'F');

        doc.setTextColor(255, 255, 255);
        doc.setFontSize(24);
        doc.setFont('helvetica', 'bold');
        doc.text("Dayflow HRMS", 20, 20);

        doc.setFontSize(14);
        doc.setFont('helvetica', 'normal');
        doc.text("Payslip Receipt", 20, 30);

        doc.setFontSize(10);
        doc.text(`${item.month} ${item.year}`, 20, 36);

        // --- Employee Details ---
        doc.setTextColor(50, 50, 50);
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text("Employee Details", 20, 55);

        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');

        const userName = item.profiles?.full_name || item.profiles?.email || "Unknown Employee";
        const email = item.profiles?.email || "";
        const dept = item.profiles?.department || "General";

        doc.text(`Name: ${userName}`, 20, 65);
        doc.text(`Email: ${email}`, 20, 72);
        doc.text(`Department: ${dept}`, 20, 79);
        doc.text(`Employee ID: ${item.profiles?.id?.split('-')[0].toUpperCase() || 'N/A'}`, 120, 65);
        doc.text(`Pay Date: ${new Date(item.created_at).toLocaleDateString()}`, 120, 72);

        // --- Line ---
        doc.setDrawColor(200, 200, 200);
        doc.line(20, 85, 190, 85);

        // --- Earnings Table Header ---
        doc.setFont('helvetica', 'bold');
        doc.setFillColor(240, 240, 240);
        doc.rect(20, 95, 170, 10, 'F');
        doc.text("Description", 25, 102);
        doc.text("Amount", 160, 102);

        // --- Content ---
        doc.setFont('helvetica', 'normal');
        let y = 115;

        // Calculated mock breakdown
        const total = parseFloat(item.amount);
        const basic = (total * 0.6).toFixed(2);
        const hra = (total * 0.2).toFixed(2);
        const allowance = (total * 0.2).toFixed(2);

        doc.text("Basic Salary", 25, y);
        doc.text(`$${basic}`, 160, y);
        y += 10;

        doc.text("HRA", 25, y);
        doc.text(`$${hra}`, 160, y);
        y += 10;

        doc.text("Special Allowance", 25, y);
        doc.text(`$${allowance}`, 160, y);
        y += 15;

        // --- Line ---
        doc.line(20, y, 190, y);
        y += 10;

        // --- Total ---
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text("Net Pay", 25, y);
        doc.setTextColor(6, 182, 212); // Primary color
        doc.text(`$${total.toFixed(2)}`, 160, y);

        // --- Footer ---
        doc.setTextColor(150, 150, 150);
        doc.setFontSize(8);
        doc.setFont('helvetica', 'italic');
        doc.text("This is a computer generated payslip and does not require signature.", 105, 280, { align: "center" });
        doc.text("© 2024 Dayflow Systems", 105, 285, { align: "center" });

        // Save
        doc.save(`Payslip_${item.month}_${item.year}.pdf`);
    };

    return (
        <div className="page-container fade-in">
            <h1 style={{ marginBottom: '2rem' }}>Payroll</h1>

            <div className="glass-panel" style={{ padding: '2rem' }}>
                <div style={{ textAlign: 'center', padding: '3rem' }}>
                    <div style={{ background: 'rgba(6, 182, 212, 0.1)', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                        <DollarSign size={32} color="var(--primary)" />
                    </div>
                    <h2 style={{ marginBottom: '0.5rem' }}>View Your Payslips</h2>
                    <p style={{ color: 'var(--text-muted)' }}>Access your monthly salary slips and tax documents.</p>

                    <div style={{ marginTop: '2rem', textAlign: 'left', maxWidth: '600px', margin: '2rem auto 0 auto' }}>
                        {loading ? (
                            <p style={{ textAlign: 'center' }}>Loading payroll data...</p>
                        ) : payrolls.length === 0 ? (
                            <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No payslips found.</p>
                        ) : (
                            payrolls.map(item => (
                                <PayslipItem
                                    key={item.id}
                                    month={`${item.month} ${item.year}`}
                                    amount={`$${item.amount}`}
                                    date={new Date(item.created_at).toLocaleDateString()}
                                    onDownload={() => handleDownload(item)}
                                />
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const PayslipItem = ({ month, amount, date, onDownload }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{ padding: '0.75rem', background: '#334155', borderRadius: '8px', color: 'white' }}>
                <FileText size={20} />
            </div>
            <div>
                <div style={{ fontWeight: '600' }}>{month}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Processed on {date}</div>
            </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>{amount}</span>
            <button
                onClick={onDownload}
                className="btn-primary"
                style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', gap: '0.5rem' }}
                title="Download PDF"
            >
                <Download size={16} /> PDF
            </button>
        </div>
    </div>
);

export default Payroll;

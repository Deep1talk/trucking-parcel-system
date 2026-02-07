'use client';
import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import ComplianceCheck from '@/components/drivers/ComplianceCheck';
import { ArrowLeft, FileText, Upload, User, Calendar } from 'lucide-react';
import { getDriverById } from '@/lib/services/driverService';
import Link from 'next/link';

export default function DriverDetailView({ id }) {
    const [driver, setDriver] = useState(null);

    useEffect(() => {
        if (id) getDriverById(id).then(setDriver);
    }, [id]);

    if (!driver) return <DashboardLayout>Loading...</DashboardLayout>;

    return (
        <DashboardLayout>
            <div className="page-header">
                <div className="header-left">
                    <Link href="/drivers" className="back-link">
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h2 className="title">{driver.name}</h2>
                        <p className="subtitle">Sales • {driver.experience} Experience</p>
                    </div>
                </div>
                <div className={`status-badge lg ${driver.status === 'Active' ? 'success' : 'danger'}`}>
                    {driver.status}
                </div>
            </div>

            <div className="grid-layout">
                <div className="main-col">
                    <div className="glass-panel padded">
                        <h3>Document Compliance</h3>
                        <div className="doc-list">

                            {/* Abstract Section */}
                            <div className="doc-item">
                                <div className="doc-info">
                                    <FileText size={20} className="text-primary" />
                                    <div>
                                        <p className="doc-name">Driver Abstract</p>
                                        <p className="doc-meta">Issued: {driver.documents?.abstract?.date || 'N/A'}</p>
                                    </div>
                                </div>
                                <div className="doc-actions">
                                    <ComplianceCheck type="Abstract" date={driver.documents?.abstract?.date} />
                                    <button className="btn-text">View</button>
                                </div>
                            </div>

                            {/* License Section */}
                            <div className="doc-item">
                                <div className="doc-info">
                                    <FileText size={20} className="text-primary" />
                                    <div>
                                        <p className="doc-name">Driver License</p>
                                        <p className="doc-meta">Expires: {driver.documents?.license?.date || 'N/A'}</p>
                                    </div>
                                </div>
                                <div className="doc-actions">
                                    <span className="text-success text-sm flex-align"><User size={14} /> Valid</span>
                                    <button className="btn-text">View</button>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                <div className="side-col">
                    <div className="glass-panel padded">
                        <h4>Driver Information</h4>
                        <div className="info-list">
                            <div className="info-row">
                                <label>License #</label>
                                <p>{driver.license}</p>
                            </div>
                            <div className="info-row">
                                <label>DOB</label>
                                <p>1985-04-12</p>
                            </div>
                        </div>
                    </div>

                    <div className="glass-panel padded mt-4">
                        <h4>Actions</h4>
                        <button className="btn-secondary w-full flex-center gap-2">
                            <Upload size={16} /> Upload New Document
                        </button>
                        <button className="btn-secondary w-full mt-2 flex-center gap-2">
                            <Calendar size={16} /> Assign Training
                        </button>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }

        .header-left { display: flex; align-items: center; gap: 1rem; }
        .back-link {
          padding: 8px;
          border-radius: 50%;
          background: rgba(0,0,0,0.05);
          color: var(--text-main);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .title { font-size: 2rem; font-weight: 700; }
        .subtitle { color: var(--text-muted); }

        .status-badge.lg { padding: 6px 16px; border-radius: 20px; font-weight: 600; font-size: 1rem; }
        .status-badge.success { background: #dcfce7; color: #166534; }
        .status-badge.danger { background: #fee2e2; color: #991b1b; }

        .grid-layout { display: grid; grid-template-columns: 2fr 1fr; gap: 2rem; }
        .glass-panel.padded { padding: 1.5rem; }

        .doc-list { display: flex; flex-direction: column; gap: 1rem; margin-top: 1rem; }
        .doc-item {
          display: flex; justify-content: space-between; align-items: center;
          padding: 1rem; background: rgba(255,255,255,0.5); border-radius: var(--radius-sm);
        }
        .doc-info { display: flex; gap: 1rem; align-items: center; }
        .doc-name { font-weight: 500; }
        .doc-meta { font-size: 0.8rem; color: var(--text-muted); }
        .doc-actions { display: flex; align-items: center; gap: 1rem; }

        .btn-text { background: none; border: none; color: var(--brand-primary); cursor: pointer; font-size: 0.9rem; }
        
        .info-list { margin-top: 1rem; display: flex; flex-direction: column; gap: 1rem; }
        .info-row label { display: block; font-size: 0.8rem; color: var(--text-muted); }
        
        .w-full { width: 100%; }
        .mt-4 { margin-top: 1rem; }
        .mt-2 { margin-top: 0.5rem; }
        .flex-center { display: flex; align-items: center; justify-content: center; }
        .gap-2 { gap: 0.5rem; }
        .btn-secondary {
           padding: 0.75rem; background: var(--bg-page); border: 1px solid var(--glass-border);
           border-radius: var(--radius-sm); cursor: pointer; color: var(--text-main);
        }
      `}</style>
        </DashboardLayout>
    );
}

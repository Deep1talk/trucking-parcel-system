'use client';
import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import MaintenanceSchedule from '@/components/vehicles/MaintenanceSchedule';
import { ArrowLeft, AlertTriangle, FileText, Upload } from 'lucide-react';
import { getVehicleById, getMaintenanceLogs } from '@/lib/services/vehicleService';
import Link from 'next/link';

export default function VehicleDetailView({ id }) {
    const [vehicle, setVehicle] = useState(null);
    const [logs, setLogs] = useState([]);
    const [activeTab, setActiveTab] = useState('overview');

    useEffect(() => {
        if (id) {
            getVehicleById(id).then(setVehicle);
            getMaintenanceLogs(id).then(setLogs);
        }
    }, [id]);

    if (!vehicle) return <DashboardLayout>Loading...</DashboardLayout>;

    return (
        <DashboardLayout>
            <div className="page-header">
                <div className="header-left">
                    <Link href="/vehicles" className="back-link">
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h2 className="title">Unit #{vehicle.unit}</h2>
                        <p className="subtitle">{vehicle.make} {vehicle.year} • {vehicle.vin}</p>
                    </div>
                </div>
                <div className={`status-badge lg ${vehicle.status === 'Active' ? 'success' : 'danger'}`}>
                    {vehicle.status}
                </div>
            </div>

            <div className="grid-layout">
                <div className="main-col">
                    {/* Section Tabs */}
                    <div className="section-tabs">
                        {['overview', 'maintenance', 'documents', 'incidents'].map(tab => (
                            <button
                                key={tab}
                                className={`section-tab ${activeTab === tab ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab)}
                            >
                                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </button>
                        ))}
                    </div>

                    {activeTab === 'maintenance' && (
                        <MaintenanceSchedule logs={logs} />
                    )}

                    {activeTab === 'overview' && (
                        <div className="glass-panel padded">
                            <h3>Vehicle Overview</h3>
                            <div className="info-grid">
                                <div className="info-item">
                                    <label>Client</label>
                                    <p>{vehicle.client}</p>
                                </div>
                                <div className="info-item">
                                    <label>Registration Date</label>
                                    <p>June 15, 2021</p>
                                </div>
                                <div className="info-item">
                                    <label>Next PM Due</label>
                                    <p className="text-warning fw-bold">{vehicle.pmDue}</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'documents' && (
                        <div className="glass-panel padded">
                            <div className="flex-between">
                                <h3>Documents</h3>
                                <button className="btn-secondary sm"><Upload size={14} /> Upload</button>
                            </div>
                            <div className="doc-list">
                                {['Registration.pdf', 'Insurance_Cert.pdf', 'Lease_Agreement.pdf'].map(doc => (
                                    <div key={doc} className="doc-item">
                                        <FileText size={20} className="text-primary" />
                                        <span>{doc}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="side-col">
                    <div className="glass-panel padded warning-bg">
                        <h4><AlertTriangle size={18} /> Compliance Status</h4>
                        <p className="status-text">
                            PM Service is due in 15 days.
                        </p>
                        <button className="btn-primary w-full mt-4">Schedule Service</button>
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

        .header-left {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .back-link {
          padding: 8px;
          border-radius: 50%;
          background: rgba(0,0,0,0.05);
          color: var(--text-main);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .title { font-size: 2rem; font-weight: 700; line-height: 1.1; }
        .subtitle { color: var(--text-muted); font-size: 1rem; }

        .status-badge.lg {
          padding: 6px 16px;
          border-radius: 20px;
          font-weight: 600;
          font-size: 1rem;
        }
        .status-badge.success { background: #dcfce7; color: #166534; }
        .status-badge.danger { background: #fee2e2; color: #991b1b; }

        .grid-layout {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 2rem;
        }

        .section-tabs {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.5rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .section-tab {
          padding: 1rem;
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          font-weight: 500;
          border-bottom: 3px solid transparent;
        }

        .section-tab.active {
          color: var(--brand-primary);
          border-bottom-color: var(--brand-primary);
        }

        .glass-panel.padded { padding: 1.5rem; }

        .info-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          margin-top: 1rem;
        }

        .info-item label {
          font-size: 0.8rem;
          color: var(--text-muted);
          display: block;
          margin-bottom: 4px;
        }

        .doc-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 1rem;
        }

        .doc-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          background: rgba(255,255,255,0.5);
          border-radius: var(--radius-sm);
        }

        .warning-bg {
          background: linear-gradient(135deg, rgba(254, 243, 199, 0.5), rgba(254, 243, 199, 0.1));
          border-color: rgba(251, 191, 36, 0.3);
        }

        .status-text {
          margin-top: 0.5rem;
          font-size: 0.9rem;
          color: #92400e;
        }

        .w-full { width: 100%; }
        .mt-4 { margin-top: 1rem; }
        .text-warning { color: var(--warning); }
        .fw-bold { font-weight: 700; }
        .text-primary { color: var(--brand-primary); }
        .flex-between { display: flex; justify-content: space-between; align-items: center; }
      `}</style>
        </DashboardLayout>
    );
}

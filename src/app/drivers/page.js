'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Search, UserPlus, CheckCircle, AlertOctagon } from 'lucide-react';
import { getDrivers } from '@/lib/services/driverService';

export default function DriversPage() {
    const [drivers, setDrivers] = useState([]);

    useEffect(() => {
        getDrivers().then(setDrivers);
    }, []);

    return (
        <DashboardLayout>
            <div className="page-header">
                <div>
                    <h2 className="title">Driver Management</h2>
                    <p className="subtitle">Track driver applications, compliance, and documents</p>
                </div>
                <div className="flex-gap">
                    <button className="btn-secondary">
                        Generate Application Link
                    </button>
                    <Link href="/drivers/new" className="btn-primary">
                        <UserPlus size={18} style={{ marginRight: '8px' }} />
                        Add Driver
                    </Link>
                </div>
            </div>

            <div className="glass-panel" style={{ padding: 0 }}>
                <div className="toolbar">
                    <div className="search-input">
                        <Search size={18} />
                        <input type="text" placeholder="Search drivers..." />
                    </div>
                </div>

                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>License No.</th>
                            <th>Experience</th>
                            <th>Status</th>
                            <th>Compliance</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {drivers.map(d => (
                            <tr key={d.id} className="hover-row">
                                <td className="font-medium">{d.name}</td>
                                <td className="font-mono">{d.license}</td>
                                <td>{d.experience}</td>
                                <td>
                                    <span className={`status-badge ${d.status.toLowerCase()}`}>
                                        {d.status}
                                    </span>
                                </td>
                                <td>
                                    {/* Mock Compliance Logic */}
                                    {d.status === 'Active' ? (
                                        <span className="flex-align text-success font-sm">
                                            <CheckCircle size={14} /> Compliant
                                        </span>
                                    ) : (
                                        <span className="flex-align text-danger font-sm">
                                            <AlertOctagon size={14} /> Missing Docs
                                        </span>
                                    )}
                                </td>
                                <td>
                                    <button className="text-muted hover:text-primary">View</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <style jsx>{`
        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 2rem;
        }

        .title { font-size: 1.5rem; font-weight: 700; }
        .subtitle { color: var(--text-muted); }

        .flex-gap { display: flex; gap: 1rem; }

        .btn-secondary {
          background: white;
          border: 1px solid var(--glass-border);
          padding: 0.75rem 1rem;
          border-radius: var(--radius-sm);
          font-weight: 500;
          cursor: pointer;
          color: var(--text-muted);
        }

        .toolbar { padding: 1rem; border-bottom: 1px solid var(--glass-border); }
        
        .search-input {
          display: flex;
          align-items: center;
          background: var(--bg-page);
          padding: 0.5rem 1rem;
          border-radius: var(--radius-sm);
          width: 300px;
          color: var(--text-muted);
        }

        .search-input input {
          border: none;
          background: transparent;
          margin-left: 0.5rem;
          flex: 1;
          outline: none;
        }

        .data-table { width: 100%; border-collapse: collapse; }
        .data-table th, .data-table td {
          padding: 1rem 1.5rem;
          text-align: left;
          border-bottom: 1px solid rgba(0,0,0,0.05);
        }

        .font-mono { font-family: monospace; }
        .font-medium { font-weight: 500; }
        .font-sm { font-size: 0.85rem; }

        .status-badge {
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 500;
        }
        .status-badge.active { background: #dcfce7; color: #166534; }
        .status-badge.inactive { background: #f1f5f9; color: #64748b; }

        .flex-align { display: flex; align-items: center; gap: 6px; }
        .text-success { color: var(--success); }
        .text-danger { color: var(--danger); }
        .text-muted { color: var(--text-muted); }
      `}</style>
        </DashboardLayout>
    );
}

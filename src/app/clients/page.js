'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Plus, Search, MoreHorizontal } from 'lucide-react';
import { getClients } from '@/lib/services/clientService';

export default function ClientsPage() {
    const [clients, setClients] = useState([]);

    useEffect(() => {
        getClients().then(setClients);
    }, []);

    return (
        <DashboardLayout>
            <div className="page-header">
                <div>
                    <h2 className="title">Client Management</h2>
                    <p className="subtitle">Manage all trucking companies and their compliance status</p>
                </div>
                <Link href="/clients/new" className="btn-primary">
                    <Plus size={18} style={{ marginRight: '8px' }} />
                    Add Client
                </Link>
            </div>

            <div className="glass-panel" style={{ padding: '0' }}>
                <div className="toolbar">
                    <div className="search-input">
                        <Search size={18} />
                        <input type="text" placeholder="Search clients..." />
                    </div>
                </div>

                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Company Name</th>
                            <th>Contact Person</th>
                            <th>Vehicles</th>
                            <th>Status</th>
                            <th style={{ textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {clients.map(client => (
                            <tr key={client.id}>
                                <td className="company-cell">
                                    <div className="avatar-sm">{client.name[0]}</div>
                                    <div>
                                        <div className="font-medium">{client.name}</div>
                                        <div className="text-muted text-sm">{client.email}</div>
                                    </div>
                                </td>
                                <td>{client.contact}</td>
                                <td>{client.vehicles} Units</td>
                                <td>
                                    <span className={`status-badge ${client.status.toLowerCase()}`}>
                                        {client.status}
                                    </span>
                                </td>
                                <td style={{ textAlign: 'right' }}>
                                    <button className="icon-btn">
                                        <MoreHorizontal size={18} />
                                    </button>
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

        .title {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 0.25rem;
        }

        .subtitle {
          color: var(--text-muted);
        }

        .toolbar {
          padding: 1rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .search-input {
          display: flex;
          align-items: center;
          background: var(--bg-page);
          border: 1px solid transparent;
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

        .data-table {
          width: 100%;
          border-collapse: collapse;
        }

        .data-table th, .data-table td {
          padding: 1rem 1.5rem;
          text-align: left;
          border-bottom: 1px solid rgba(0,0,0,0.05);
        }

        .data-table th {
          font-size: 0.8rem;
          text-transform: uppercase;
          color: var(--text-muted);
          font-weight: 600;
        }

        .company-cell {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .avatar-sm {
          width: 32px;
          height: 32px;
          background: var(--brand-primary);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .status-badge {
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 500;
        }

        .status-badge.active { background: rgba(var(--primary-hue), 90%, 40%, 0.1); color: var(--brand-primary); }
        .status-badge.inactive { background: #f1f5f9; color: #64748b; }

        .icon-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-muted);
        }
      `}</style>
        </DashboardLayout>
    );
}

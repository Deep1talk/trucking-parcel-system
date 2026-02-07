'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Search, Filter, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { getVehicles } from '@/lib/services/vehicleService';

export default function VehiclesPage() {
    const [vehicles, setVehicles] = useState([]);

    useEffect(() => {
        getVehicles().then(setVehicles);
    }, []);

    const getStatusIcon = (status) => {
        if (status === 'Active') return <CheckCircle size={16} className="text-success" />;
        if (status === 'Out of Service') return <XCircle size={16} className="text-danger" />;
        return <AlertTriangle size={16} className="text-warning" />;
    };

    return (
        <DashboardLayout>
            <div className="page-header">
                <div>
                    <h2 className="title">Vehicle Fleet</h2>
                    <p className="subtitle">Manage vehicle registry, maintenance, and compliance</p>
                </div>
                <Link href="/vehicles/new" className="btn-primary">
                    Add Vehicle
                </Link>
            </div>

            <div className="glass-panel" style={{ padding: 0 }}>
                <div className="toolbar">
                    <div className="search-input">
                        <Search size={18} />
                        <input type="text" placeholder="Search VIN, Unit #..." />
                    </div>
                    <button className="filter-btn">
                        <Filter size={16} /> Filter
                    </button>
                </div>

                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Unit #</th>
                            <th>Make / Year</th>
                            <th>VIN</th>
                            <th>Client</th>
                            <th>Next PM Due</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {vehicles.map(v => (
                            <tr key={v.id} className="cursor-pointer hover-row">
                                <td>
                                    <Link href={`/vehicles/${v.id}`} className="unit-link">
                                        {v.unit}
                                    </Link>
                                </td>
                                <td>{v.make} {v.year}</td>
                                <td className="font-mono text-sm">{v.vin}</td>
                                <td>{v.client}</td>
                                <td>
                                    <span className={new Date(v.pmDue) < new Date() ? 'text-danger fw-bold' : ''}>
                                        {v.pmDue}
                                    </span>
                                </td>
                                <td>
                                    <div className="status-cell">
                                        {getStatusIcon(v.status)}
                                        <span>{v.status}</span>
                                    </div>
                                </td>
                                <td>
                                    <Link href={`/vehicles/${v.id}`} className="view-link">View</Link>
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

        .toolbar {
          padding: 1rem;
          border-bottom: 1px solid var(--glass-border);
          display: flex;
          gap: 1rem;
        }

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

        .filter-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 0 1rem;
          background: var(--bg-page);
          border: 1px solid transparent;
          border-radius: var(--radius-sm);
          cursor: pointer;
        }

        .data-table { width: 100%; border-collapse: collapse; }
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

        .unit-link {
          font-weight: 600;
          color: var(--brand-primary);
        }

        .status-cell {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.9rem;
        }

        .view-link {
          font-size: 0.85rem;
          color: var(--text-muted);
          text-decoration: underline;
        }

        .text-success { color: var(--success); }
        .text-danger { color: var(--danger); }
        .text-warning { color: var(--warning); }
        .text-sm { font-size: 0.85rem; }
        .font-mono { font-family: monospace; }
        .fw-bold { font-weight: 700; }
      `}</style>
        </DashboardLayout>
    );
}

'use client';
import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { FileText, Download, User, Calendar } from 'lucide-react';

const MOCK_LOGS = [
    { id: 1, action: 'User Login', user: 'Apex Admin', ip: '192.168.1.1', time: '2023-10-25 09:00:15', details: 'Successful login' },
    { id: 2, action: 'Client Created', user: 'Apex Admin', ip: '192.168.1.1', time: '2023-10-25 09:15:00', details: 'Created "ABC Trucking Ltd"' },
    { id: 3, action: 'Vehicle Added', user: 'ABC Dispatch', ip: '203.0.113.45', time: '2023-10-25 10:30:22', details: 'Added Unit #1005' },
    { id: 4, action: 'Document Upload', user: 'Michael Chen', ip: '198.51.100.23', time: '2023-10-25 11:45:10', details: 'Uploaded Abstract (May 2025)' },
    { id: 5, action: 'Maintenance Logged', user: 'ABC Dispatch', ip: '203.0.113.45', time: '2023-10-26 08:20:05', details: 'PM Service for Unit #1001' },
];

export default function ReportsPage() {
    const [logs] = useState(MOCK_LOGS);

    return (
        <DashboardLayout>
            <div className="page-header">
                <div>
                    <h2 className="title">System Audit Logs</h2>
                    <p className="subtitle">Track all user activities and system events</p>
                </div>
                <button className="btn-primary">
                    <Download size={18} style={{ marginRight: '8px' }} />
                    Export CSV
                </button>
            </div>

            <div className="glass-panel" style={{ padding: 0 }}>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Timestamp</th>
                            <th>User</th>
                            <th>Action</th>
                            <th>Details</th>
                            <th>IP Address</th>
                        </tr>
                    </thead>
                    <tbody>
                        {logs.map(log => (
                            <tr key={log.id}>
                                <td className="text-muted font-mono text-sm">{log.time}</td>
                                <td>
                                    <div className="flex-align">
                                        <User size={14} className="text-muted" />
                                        <span>{log.user}</span>
                                    </div>
                                </td>
                                <td className="font-medium">{log.action}</td>
                                <td>{log.details}</td>
                                <td className="text-muted font-mono text-sm">{log.ip}</td>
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
        .data-table { width: 100%; border-collapse: collapse; }
        .data-table th, .data-table td {
          padding: 1rem 1.5rem;
          text-align: left;
          border-bottom: 1px solid rgba(0,0,0,0.05);
        }
        .text-muted { color: var(--text-muted); }
        .font-mono { font-family: monospace; }
        .text-sm { font-size: 0.85rem; }
        .flex-align { display: flex; align-items: center; gap: 8px; }
        .font-medium { font-weight: 500; }
      `}</style>
        </DashboardLayout>
    );
}

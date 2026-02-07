'use client';
import { useState } from 'react';
import { Calendar, Wrench, FileText, Plus, AlertCircle } from 'lucide-react';

export default function MaintenanceSchedule({ logs, onAddLog }) {
    const [activeTab, setActiveTab] = useState('PM'); // PM or REPAIR

    return (
        <div className="maintenance-section">
            <div className="tabs">
                <button
                    className={`tab ${activeTab === 'PM' ? 'active' : ''}`}
                    onClick={() => setActiveTab('PM')}
                >
                    <Calendar size={16} /> Preventive Maintenance
                </button>
                <button
                    className={`tab ${activeTab === 'REPAIR' ? 'active' : ''}`}
                    onClick={() => setActiveTab('REPAIR')}
                >
                    <Wrench size={16} /> Repairs & Service
                </button>
            </div>

            <div className="tab-content glass-panel">
                <div className="content-header">
                    <h4>{activeTab === 'PM' ? 'Scheduled Maintenance Logs' : 'Repair History'}</h4>
                    <button className="btn-secondary sm">
                        <Plus size={14} /> Log {activeTab === 'PM' ? 'PM' : 'Repair'}
                    </button>
                </div>

                {logs.filter(l => (activeTab === 'PM' ? l.type === 'PM' : l.type === 'Repair')).length === 0 ? (
                    <div className="empty-state">
                        <p>No {activeTab === 'PM' ? 'maintenance' : 'repair'} records found.</p>
                    </div>
                ) : (
                    <div className="timeline">
                        {logs.filter(l => (activeTab === 'PM' ? l.type === 'PM' : l.type === 'Repair')).map(log => (
                            <div key={log.id} className="timeline-item">
                                <div className="date-badge">
                                    <span className="month">{new Date(log.date).toLocaleString('default', { month: 'short' })}</span>
                                    <span className="day">{new Date(log.date).getDate()}</span>
                                </div>
                                <div className="details">
                                    <div className="log-header">
                                        <h5>{log.description}</h5>
                                        <span className="cost">${log.cost}</span>
                                    </div>
                                    <div className="meta">
                                        {log.document && (
                                            <span className="doc-link">
                                                <FileText size={14} /> {log.document}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <style jsx>{`
        .tabs {
          display: flex;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .tab {
          padding: 0.75rem 1.5rem;
          background: transparent;
          border: none;
          border-bottom: 2px solid transparent;
          color: var(--text-muted);
          cursor: pointer;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.2s;
        }

        .tab:hover { color: var(--text-main); }
        
        .tab.active {
          color: var(--brand-primary);
          border-bottom-color: var(--brand-primary);
        }

        .content-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .timeline {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .timeline-item {
          display: flex;
          gap: 1.5rem;
        }

        .date-badge {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: 50px;
          height: 50px;
          background: rgba(0,0,0,0.05);
          border-radius: var(--radius-sm);
          font-weight: 700;
          line-height: 1.1;
        }

        .month { font-size: 0.7rem; text-transform: uppercase; color: var(--text-muted); }
        .day { font-size: 1.1rem; }

        .details {
          flex: 1;
          padding: 1rem;
          background: rgba(255,255,255,0.5);
          border-radius: var(--radius-sm);
        }

        .log-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 0.5rem;
        }

        .log-header h5 { font-size: 1rem; margin: 0; }
        .cost { font-weight: 600; }

        .doc-link {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.8rem;
          color: var(--brand-primary);
          cursor: pointer;
        }

        .btn-secondary.sm {
          font-size: 0.75rem;
          padding: 6px 12px;
          background: rgba(0,0,0,0.05);
          border: none;
          border-radius: 4px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
        }
      `}</style>
        </div>
    );
}

'use client';
import DashboardLayout from '@/components/layout/DashboardLayout';

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="dashboard-view">
        <h2 className="page-title">Dashboard Overview</h2>

        <div className="stats-grid">
          <div className="stat-card glass-panel">
            <h3>Total Vehicles</h3>
            <p className="value">124</p>
            <span className="trend positive">+12 new this month</span>
          </div>
          <div className="stat-card glass-panel">
            <h3>Active Drivers</h3>
            <p className="value">86</p>
            <span className="trend neutral">Currently active</span>
          </div>
          <div className="stat-card glass-panel alert">
            <h3>Compliance Alerts</h3>
            <p className="value">3</p>
            <span className="trend negative">Requires attention</span>
          </div>
        </div>

        {/* Placeholder for more widgets */}
      </div>

      <style jsx>{`
        .page-title {
          font-size: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.5rem;
        }

        .stat-card {
          padding: 1.5rem;
          background: white;
        }

        .stat-card h3 {
          font-size: 0.9rem;
          color: var(--text-muted);
          margin-bottom: 0.5rem;
        }

        .value {
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 0.5rem;
        }

        .trend {
          font-size: 0.8rem;
          padding: 2px 8px;
          border-radius: 12px;
          display: inline-block;
        }

        .trend.positive { background: #dcfce7; color: #166534; }
        .trend.neutral { background: #f1f5f9; color: #475569; }
        .trend.negative { background: #fee2e2; color: #991b1b; }
      `}</style>
    </DashboardLayout>
  );
}

'use client';
import Sidebar from './Sidebar';
import Header from './Header';

export default function DashboardLayout({ children }) {
    return (
        <div className="dashboard-container">
            <Sidebar />
            <main className="main-content">
                <Header />
                <div className="content-scroll">
                    {children}
                </div>
            </main>

            <style jsx>{`
        .dashboard-container {
          display: flex;
          min-height: 100vh;
          background: var(--bg-page);
        }

        .main-content {
          margin-left: var(--sidebar-width);
          flex: 1;
          display: flex;
          flex-direction: column;
          padding: 1.5rem;
          height: 100vh;
        }

        .content-scroll {
          flex: 1;
          overflow-y: auto;
          padding-bottom: 2rem;
        }
      `}</style>
        </div>
    );
}

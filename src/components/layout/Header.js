'use client';
import { Bell, Search, Menu } from 'lucide-react';

export default function Header() {
    return (
        <header className="header glass-panel">
            <div className="search-bar">
                <Search size={18} className="search-icon" />
                <input type="text" placeholder="Search vehicles, drivers..." />
            </div>

            <div className="actions">
                <button className="icon-btn">
                    <Bell size={20} />
                    <span className="badge">3</span>
                </button>
            </div>

            <style jsx>{`
        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 1.5rem;
          height: var(--header-height);
          margin-bottom: 2rem;
          background: rgba(255, 255, 255, 0.8);
        }

        .search-bar {
          position: relative;
          display: flex;
          align-items: center;
          width: 300px;
        }

        .search-icon {
          position: absolute;
          left: 12px;
          color: var(--text-muted);
        }

        input {
          width: 100%;
          padding: 10px 10px 10px 40px;
          border-radius: var(--radius-sm);
          border: 1px solid transparent;
          background: rgba(0,0,0,0.03);
          outline: none;
          font-family: inherit;
          transition: all 0.2s;
        }

        input:focus {
          background: white;
          border-color: var(--brand-primary);
          box-shadow: 0 0 0 3px rgba(var(--primary-hue), 90%, 50%, 0.1);
        }

        .actions {
          display: flex;
          gap: 1rem;
        }

        .icon-btn {
          background: none;
          border: none;
          cursor: pointer;
          position: relative;
          color: var(--text-muted);
          transition: color 0.2s;
        }

        .icon-btn:hover {
          color: var(--brand-primary);
        }

        .badge {
          position: absolute;
          top: -2px;
          right: -2px;
          background: var(--danger);
          color: white;
          font-size: 10px;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid white;
        }
      `}</style>
        </header>
    );
}

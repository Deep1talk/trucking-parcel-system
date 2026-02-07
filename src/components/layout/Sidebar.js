'use client';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
    LayoutDashboard,
    Users,
    Truck,
    FileText,
    Settings,
    LogOut,
    UserCircle
} from 'lucide-react';
import { getCurrentUser, switchUser } from '@/lib/services/authService';

export default function Sidebar() {
    const pathname = usePathname();
    const [user, setUser] = useState(null);

    useEffect(() => {
        setUser(getCurrentUser());
    }, []);

    if (!user) return null;

    const getLinks = (role) => {
        switch (role) {
            case 'APEX_ADMIN':
                return [
                    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
                    { href: '/clients', label: 'Clients', icon: Users },
                    { href: '/vehicles', label: 'Vehicles', icon: Truck },
                    { href: '/drivers', label: 'Drivers', icon: UserCircle },
                    { href: '/reports', label: 'Reports', icon: FileText },
                    { href: '/settings', label: 'Settings', icon: Settings },
                ];
            case 'CLIENT':
                return [
                    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
                    { href: '/vehicles', label: 'My Vehicles', icon: Truck },
                    { href: '/drivers', label: 'My Drivers', icon: UserCircle },
                    { href: '/documents', label: 'Documents', icon: FileText },
                ];
            case 'DRIVER':
                return [
                    { href: '/dashboard', label: 'My Profile', icon: UserCircle },
                    { href: '/assignments', label: 'Assignments', icon: Truck },
                ];
            default:
                return [];
        }
    };

    const links = getLinks(user.role);

    return (
        <aside className="sidebar">
            <div className="branding">
                <div className="logo-icon">
                    <Truck size={24} color="white" />
                </div>
                <h1>TruckComply</h1>
            </div>

            <div className="user-profile glow-effect">
                <div className="avatar">{user.name[0]}</div>
                <div className="info">
                    <p className="name">{user.name}</p>
                    <span className="role-badge">{user.role.replace('_', ' ')}</span>
                </div>
            </div>

            <nav className="nav-menu">
                {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = pathname === link.href;
                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`nav-item ${isActive ? 'active' : ''}`}
                        >
                            <Icon size={20} />
                            <span>{link.label}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="debug-role-switcher">
                <p>Debug: Switch Role</p>
                <div className="buttons">
                    <button onClick={() => switchUser('ADMIN')}>Admin</button>
                    <button onClick={() => switchUser('CLIENT')}>Client</button>
                    <button onClick={() => switchUser('DRIVER')}>Driver</button>
                </div>
            </div>

            <style jsx>{`
        .sidebar {
          width: var(--sidebar-width);
          height: 100vh;
          background: var(--bg-card);
          border-right: 1px solid var(--glass-border);
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          position: fixed;
          left: 0;
          top: 0;
        }
        
        .branding {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2.5rem;
          padding-left: 0.5rem;
        }

        .logo-icon {
          background: var(--brand-primary);
          padding: 8px;
          border-radius: 8px;
          display: flex;
          box-shadow: 0 0 15px var(--brand-primary);
        }

        h1 {
          font-size: 1.25rem;
          font-weight: 700;
          letter-spacing: -0.5px;
        }

        .user-profile {
          background: rgba(255,255,255,0.03);
          padding: 1rem;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2rem;
          border: 1px solid rgba(255,255,255,0.05);
        }

        .avatar {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, var(--brand-primary), var(--brand-secondary));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          color: white;
        }

        .info {
          display: flex;
          flex-direction: column;
        }

        .name {
          font-size: 0.9rem;
          font-weight: 600;
        }

        .role-badge {
          font-size: 0.7rem;
          color: var(--text-muted);
          text-transform: uppercase;
        }

        .nav-menu {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          flex: 1;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.8rem 1rem;
          border-radius: var(--radius-sm);
          color: var(--text-muted);
          transition: all 0.2s;
        }

        .nav-item:hover {
          background: rgba(255,255,255,0.03);
          color: var(--text-main);
        }

        .nav-item.active {
          background: linear-gradient(90deg, rgba(var(--primary-hue), 90%, 40%, 0.1), transparent);
          color: var(--brand-primary);
          border-left: 3px solid var(--brand-primary);
        }

        .debug-role-switcher {
          padding-top: 1rem;
          border-top: 1px solid var(--glass-border);
        }

        .debug-role-switcher p {
           font-size: 0.7rem;
           margin-bottom: 0.5rem;
           color: var(--text-muted);
        }

        .debug-role-switcher .buttons {
          display: flex;
          gap: 0.5rem;
        }

        .debug-role-switcher button {
          font-size: 0.7rem;
          padding: 4px 8px;
          background: var(--bg-dark);
          color: var(--text-muted);
          border: 1px solid var(--glass-border);
          border-radius: 4px;
          cursor: pointer;
        }
      `}</style>
        </aside>
    );
}

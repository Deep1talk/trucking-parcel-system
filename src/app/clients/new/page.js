'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { ArrowLeft, Save, Plus } from 'lucide-react';
import Link from 'next/link';
import { createClient } from '@/lib/services/clientService';

export default function NewClientPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: '',
        contact: '',
        email: '',
        phone: '',
        address: ''
    });

    const [services, setServices] = useState([
        { id: 1, name: 'Permit Renewal', rate: 150 },
        { id: 2, name: 'Tax Filing (Quarterly)', rate: 300 }
    ]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        await createClient(formData);
        router.push('/clients');
    };

    const handleServiceChange = (id, field, value) => {
        setServices(services.map(s => s.id === id ? { ...s, [field]: value } : s));
    };

    return (
        <DashboardLayout>
            <div className="page-header">
                <div className="header-left">
                    <Link href="/clients" className="back-link">
                        <ArrowLeft size={20} />
                    </Link>
                    <h2 className="title">Add New Client</h2>
                </div>
                <button onClick={handleSubmit} className="btn-primary">
                    <Save size={18} style={{ marginRight: '8px' }} />
                    Save Client
                </button>
            </div>

            <div className="form-grid">
                <div className="glass-panel padded">
                    <h3 className="section-title">Company Information</h3>
                    <div className="form-group">
                        <label>Company Name</label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g. ABC Trucking Ltd"
                        />
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Contact Person</label>
                            <input
                                type="text"
                                value={formData.contact}
                                onChange={e => setFormData({ ...formData, contact: e.target.value })}
                            />
                        </div>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Phone</label>
                            <input
                                type="text"
                                value={formData.phone}
                                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                            />
                        </div>
                        <div className="form-group">
                            <label>Address</label>
                            <input
                                type="text"
                                value={formData.address}
                                onChange={e => setFormData({ ...formData, address: e.target.value })}
                            />
                        </div>
                    </div>
                </div>

                <div className="glass-panel padded">
                    <div className="section-header">
                        <h3 className="section-title">Services & Rates Default</h3>
                        <button className="btn-secondary sm">
                            <Plus size={14} /> Add Service
                        </button>
                    </div>

                    <div className="services-list">
                        {services.map(service => (
                            <div key={service.id} className="service-row">
                                <input
                                    type="text"
                                    value={service.name}
                                    onChange={e => handleServiceChange(service.id, 'name', e.target.value)}
                                    className="service-name"
                                />
                                <div className="rate-input">
                                    <span>$</span>
                                    <input
                                        type="number"
                                        value={service.rate}
                                        onChange={e => handleServiceChange(service.id, 'rate', e.target.value)}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style jsx>{`
        .page-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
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
          transition: background 0.2s;
        }

        .back-link:hover {
          background: rgba(0,0,0,0.1);
        }

        .title {
          font-size: 1.5rem;
          font-weight: 700;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 1.5rem;
        }

        .glass-panel.padded {
          padding: 2rem;
        }

        .section-title {
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        label {
          display: block;
          font-size: 0.85rem;
          font-weight: 500;
          margin-bottom: 0.5rem;
          color: var(--text-muted);
        }

        input {
          width: 100%;
          padding: 0.8rem;
          border-radius: var(--radius-sm);
          border: 1px solid rgba(0,0,0,0.1);
          background: rgba(255,255,255,0.5);
          outline: none;
          transition: all 0.2s;
        }

        input:focus {
          background: white;
          border-color: var(--brand-primary);
          box-shadow: 0 0 0 3px rgba(var(--primary-hue), 90%, 50%, 0.1);
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .btn-secondary.sm {
          font-size: 0.75rem;
          padding: 4px 8px;
          background: rgba(0,0,0,0.05);
          border: none;
          border-radius: 4px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .services-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .service-row {
          display: flex;
          gap: 0.75rem;
        }

        .service-name {
          flex: 2;
        }

        .rate-input {
          flex: 1;
          position: relative;
        }

        .rate-input span {
          position: absolute;
          left: 10px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
          font-size: 0.9rem;
        }

        .rate-input input {
          padding-left: 24px;
        }
      `}</style>
        </DashboardLayout>
    );
}

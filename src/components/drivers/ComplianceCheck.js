'use client';
import { useState } from 'react';
import { Check, X, AlertTriangle } from 'lucide-react';
import { validateAbstractDate } from '@/lib/services/driverService';

export default function ComplianceCheck({ type, date }) {
    // Logic to check compliance
    // For Abstracts: Date must be < 15 days old from now.

    const isAbstract = type === 'Abstract';
    let isValid = true;
    let message = '';

    if (isAbstract && date) {
        if (!validateAbstractDate(date)) {
            isValid = false;
            message = 'Abstract is older than 15 days. Please upload a new one.';
        }
    }

    if (!date) return <span className="text-muted">Not uploaded</span>;

    return (
        <div className={`compliance-status ${isValid ? 'valid' : 'invalid'}`}>
            {isValid ? <Check size={16} /> : <X size={16} />}
            <span>{isValid ? 'Valid' : 'Invalid'}</span>
            {!isValid && <span className="error-msg">{message}</span>}

            <style jsx>{`
        .compliance-status {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.9rem;
          font-weight: 500;
        }
        .valid { color: var(--success); }
        .invalid { color: var(--danger); }
        .error-msg {
            font-size: 0.75rem;
            margin-left: 8px;
            background: #fee2e2;
            padding: 2px 6px;
            border-radius: 4px;
        }
      `}</style>
        </div>
    );
}

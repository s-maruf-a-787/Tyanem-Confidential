// src/data/accountData.js
import {User} from 'lucide-react';

export const accountData = {
    founder: {
        role: 'Founder', totalPayable: 11250, totalPaid: 4800, totalRevenue: 0,
        transactions: [
        ]
    },
    cofounder: {
        role: 'Co-Founder', totalPayable: 15750, totalPaid: 15000, totalRevenue: 0,
        transactions: [
            { id: 1, type: 'payment', amount: 1200, date: '2024-01-15', description: 'Development Tools' },
            { id: 2, type: 'revenue', amount: 100, date: '2025-02-05', description: 'Revenue Withdraw' },
            { id: 3, type: 'paid', amount: 5000, date: '2025-08-27', description: 'Phase 1 Contribution' },
            { id: 4, type: 'paid', amount: 10000, date: '2025-09-05', description: 'Phase 1 Contribution' },

        ]
    },
    ceo: {
        role: 'CEO', totalPayable: 18000, totalPaid: 51200, totalRevenue: 0,
        transactions: [
            { id: 1, type: 'paid', amount: 18000, date: '2025-09-01', description: 'Phase 1 Installment Completed' },
            { id: 2, type: 'paid', amount: 18700, date: '2025-09-01', description: 'Phase 2 Contribution' },
            { id: 3, type: 'revenue', amount: 50, date: '2025-09-05', description: 'Revenue Withdraw' },
            { id: 4, type: 'paid', amount: 3300, date: '2025-09-10', description: 'Phase 2 Installment Completed' },
            { id: 5, type: 'paid', amount: 11200, date: '2024-09-10', description: 'Phase 3 Contribution' },
        ]
    }
     // Add other team members here if you have them
};



// Role options for the selector
export const roleOptions = [
    {
        value: 'founder',
        label: 'Founder',
        description: 'Founding member financial overview',
        icon: User
    },
    {
        value: 'cofounder',
        label: 'Co-Founder',
        description: 'Co-founding member financial data',
        icon: User
    },
    {
        value: 'ceo',
        label: 'CEO',
        description: 'Chief Executive Officer finances',
        icon: User
    }
    // Add other team members here if you have them
];
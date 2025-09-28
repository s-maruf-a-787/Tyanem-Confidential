// src/data/tasks.js

export const sections = [
    {
        id: 'legal',
        title: 'Legal & Administrative',
        tasks: [
            { id: 1, title: 'Finalize and create official templates for company Invoices.', assignedTo: [{ name: 'Sheikh Maruf Ahammed', role: 'cofounder' }], duration: '2-3 Days', deadline: 'Sep 12, 2025' },
            { id: 2, title: 'Draft and standardize the Offer Letter for new hires.', assignedTo: [{ name: 'Md Omor Faruque Abir', role: 'ceo' }], duration: '2-4 Days', deadline: 'Sep 13, 2025' },
            { id: 3, title: 'Prepare the official Agreement Paper for partners and clients.', assignedTo: [{ name: 'Md Omor Faruque Abir', role: 'ceo' }], duration: '3-5 Days', deadline: 'Sep 14, 2025' },
            { id: 7, title: 'File for Copyright protection for all intellectual property.', assignedTo: [{ name: 'Md Omor Faruque Abir', role: 'ceo' }], duration: '2-5 Days', deadline: 'Sep 14, 2025' },
            { id: 5, title: 'Secure the company\'s TIN Certificate for tax purposes.', assignedTo: [{ name: 'Sheikh Maruf Ahammed', role: 'cofounder' }], duration: '3-7 Days', deadline: 'Sep 16, 2025' },
            { id: 6, title: 'Establish Bank Accounts and payment gateways.', assignedTo: [{ name: 'Sheikh Maruf Ahammed', role: 'cofounder' }], duration: '5-10 Days', deadline: 'Sep 19, 2025' },
            { id: 4, title: 'Complete the application process for the company Trade License.', assignedTo: [{ name: 'Md Omor Faruque Abir', role: 'ceo' }], duration: '5-15 Days', deadline: 'Sep 24, 2025' },
            // --- NEW TASK ---
            { id: 52, title: 'PCI DSS Initial Audit Setup', assignedTo: [{ name: 'Sheikh Maruf Ahammed', role: 'cofounder' }, { name: 'Md. Noyon Hassan', role: 'founder' }], duration: '7-14 Days', deadline: 'Oct 08, 2025' },
        ]
    },
    {
        id: 'branding',
        title: 'Branding & Marketing',
        tasks: [
            { id: 12, title: 'Create and manage all official Social Media Pages.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '2-3 Days', deadline: 'Sep 12, 2025' },
            { id: 13, title: 'Design the Tyanote App Icon and its corresponding Maskable Icon.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '3-5 Days', deadline: 'Sep 14, 2025' },
            // --- NEW TASK ---
            { id: 56, title: 'Social Media Assets Making', assignedTo: [{ name: 'Md Omor Faruque Abir', role: 'ceo' }, { name: 'Md. Noyon Hassan', role: 'founder' }], duration: '4-7 Days', deadline: 'Sep 19, 2025' },
            { id: 9, title: 'Create a high-impact Tyanote Promo Page.', assignedTo: [{ name: 'Md. Omor Faruque Abir', role: 'ceo' }, { name: 'Md. Noyon Hassan', role: 'founder' }], duration: '7-10 Days', deadline: 'Sep 19, 2025' },
            { id: 10, title: 'Design the official Tyana AI Logo and brand assets.', assignedTo: [{ name: 'Md Omor Faruque Abir', role: 'ceo' }], duration: '5-10 Days', deadline: 'Sep 19, 2025' },
            { id: 11, title: 'Produce a compelling Promo Video for Tyanote\'s launch campaign.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }, { name: 'Md Omor Faruque Abir', role: 'ceo' }], duration: '10-15 Days', deadline: 'Sep 24, 2025' },
            { id: 8, title: 'Design and develop the official Tyanem Company Website.', assignedTo: [{ name: 'Md Omor Faruque Abir', role: 'ceo' }, { name: 'Md. Noyon Hassan', role: 'founder' }], duration: '15-25 Days', deadline: 'Oct 04, 2025' },
            // --- NEW TASK ---
            { id: 53, title: 'Google & Apple App Store ASO Optimization', assignedTo: [{ name: 'Md Omor Faruque Abir', role: 'ceo' }, { name: 'Md. Noyon Hassan', role: 'founder' }], duration: '3-5 Days', deadline: 'Oct 09, 2025' },
        ]
    },
    {
        id: 'development',
        title: 'Core Application Development (Tyanote)',
        note: 'All development tasks will be tested by Sheikh Maruf Ahammed (Co-Founder & QA Engineer).',
        tasks: [
            { id: 14, title: 'Implement the CI/CD Pipeline.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '3-5 Days', deadline: 'Sep 14, 2025' },
            { id: 21, title: 'Implement custom App Sound effects and notifications.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '3-5 Days', deadline: 'Sep 14, 2025' },
            { id: 16, title: 'Build and secure the primary user Authentication System.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '5-8 Days', deadline: 'Sep 17, 2025' },
            { id: 17, title: 'Design and implement the Community & Trash Page UI/UX.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '7-10 Days', deadline: 'Sep 19, 2025' },
            { id: 18, title: 'Develop a secure Proctored Exam System.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }, { name: 'Md. Omor Faruque Abir', role: 'ceo' }], duration: '20-30 Days', deadline: 'Oct 09, 2025' },
            { id: 19, title: 'Integrate strategic AI features to enhance user experience.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }, { name: 'Md. Omor Faruque Abir', role: 'ceo' }], duration: '25-35 Days', deadline: 'Oct 14, 2025' },
            { id: 20, title: 'Develop cross-platform Android + iOS (React Native) apps.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '30-45 Days', deadline: 'Oct 24, 2025' },
            { id: 15, title: 'Develop the core Tyanote (Front-end/Back-end) architecture.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '45-60 Days', deadline: 'Nov 08, 2025' },
            { id: 22, title: 'Add Backend to Schedule & Quick Notes Features.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '5-7 Days', deadline: 'Nov 15, 2025' },
            { id: 23, title: 'Fix UI/UX and Functionality of Quick Notes Feature.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '2-4 Days', deadline: 'Nov 19, 2025' },
            { id: 24, title: 'Implement Email Service and all automated emails.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '4-6 Days', deadline: 'Nov 25, 2025' },
            { id: 25, title: 'Add Backend to My Account and Bookmarks Page.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '4-6 Days', deadline: 'Dec 01, 2025' },
            { id: 26, title: 'Fix UI/UX and add file opening system to Bookmarks Page.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '3-5 Days', deadline: 'Dec 06, 2025' },
            { id: 27, title: 'Verify Reminder Alert Notification logic (12/24hr).', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '1-2 Days', deadline: 'Dec 08, 2025' },
            { id: 28, title: 'Fix logic of Storage Used Stat Card on Control Center Page.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '2-3 Days', deadline: 'Dec 11, 2025' },
            { id: 29, title: 'Implement Real Time Push Notification System in Web App.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '3-5 Days', deadline: 'Dec 16, 2025' },
            { id: 30, title: 'Add Backend to Learn And Win, Leaderboard, and Care Page.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '7-10 Days', deadline: 'Dec 26, 2025' },
            { id: 31, title: 'Implement SDK for In-App File Opening.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '5-7 Days', deadline: 'Jan 02, 2026' },
            { id: 32, title: 'Add multi-select Note Deletion in Widgets.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '4-6 Days', deadline: 'Jan 08, 2026' },
            { id: 33, title: 'Fix Start Studying Button timer logic.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '2-3 Days', deadline: 'Jan 11, 2026' },
            { id: 34, title: 'Fix UI of Generate Summary PDF (Portal & Widget).', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '2-3 Days', deadline: 'Jan 14, 2026' },
            { id: 35, title: 'Fix Multiple Clicks Bug on create actions.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '2-3 Days', deadline: 'Jan 17, 2026' },
            { id: 36, title: 'Implement full Point System and Realtime Updates.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '15-20 Days', deadline: 'Feb 06, 2026' },
            { id: 37, title: 'Convert all Alert Messages to Toasts.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '2-3 Days', deadline: 'Feb 09, 2026' },
            { id: 46, title: "Implement Dynamic PDF Upload for 'Test Me' Feature.", assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '5-8 Days', deadline: 'Feb 17, 2026' },
            { id: 47, title: "Develop New User Onboarding Flow (Feature Tour & Survey).", assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }, { name: 'Md Omor Faruque Abir', role: 'ceo' }], duration: '10-15 Days', deadline: 'Mar 04, 2026' },
            { id: 48, title: "Implement Real-time Profile Status in Community.", assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '7-12 Days', deadline: 'Mar 16, 2026' },
            { id: 49, title: "Design and Implement 'Daily Snapshot' Modal.", assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }, { name: 'Md Omor Faruque Abir', role: 'ceo' }], duration: '15-25 Days', deadline: 'Apr 10, 2026' },
        ]
    },
    {
        id: 'internal',
        title: 'Internal Systems',
        tasks: [
            // --- NEW TASK ---
            { id: 55, title: 'Domain Configuration', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '1-3 Days', deadline: 'Sep 12, 2025' },
            // --- NEW TASK ---
            { id: 54, title: 'Domain Site Lock Protection Setup', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '1-2 Days', deadline: 'Sep 26, 2025' },
            { id: 40, title: 'Design and build the comprehensive Admin Dashboard.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '15-20 Days', deadline: 'Sep 29, 2025' },
            { id: 41, title: 'Develop the internal Project Management System.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '15-25 Days', deadline: 'Oct 04, 2025' },
        ]
    },
    {
        id: 'policy',
        title: 'Policies & Strategy',
        tasks: [
            { id: 43, title: 'Draft Privacy Policy, Terms of Service, Security Policy, and Guidelines.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }], duration: '4-7 Days', deadline: 'Sep 16, 2025' },
            { id: 42, title: 'Develop comprehensive Business Models for monetization.', assignedTo: [{ name: 'Md Omor Faruque Abir', role: 'ceo' }, { name: 'Sheikh Maruf Ahammed', role: 'cofounder' }], duration: '7-14 Days', deadline: 'Sep 23, 2025' },
            { id: 44, title: 'Prepare a proper weekly/monthly Work Schedule for the company.', assignedTo: [{ name: 'Md Omor Faruque Abir', role: 'ceo' }], duration: '2-3 Days', deadline: 'Sep 26, 2025' },
            { id: 50, title: 'Prepare Pre-launch & Post-launch Cost Estimation.', assignedTo: [{ name: 'Sheikh Maruf Ahammed', role: 'cofounder' }, { name: 'Md Omor Faruque Abir', role: 'ceo' }], duration: '5-10 Days', deadline: 'Oct 06, 2025' },
            // --- NEW TASK ---
            { id: 51, title: 'Complete GDPR Compliance Setup', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }, { name: 'Md Omor Faruque Abir', role: 'ceo' }], duration: '5-10 Days', deadline: 'Oct 16, 2025' },
            // --- NEW TASK ---
            { id: 57, title: 'Security Audit Setup', assignedTo: [{ name: 'Md Omor Faruque Abir', role: 'ceo' }, { name: 'Md. Noyon Hassan', role: 'founder' }, { name: 'Sheikh Maruf Ahammed', role: 'cofounder' }], duration: '10-20 Days', deadline: 'Jan 27, 2026' },
        ]
    },
    {
        id: 'research',
        title: 'Research & Development',
        tasks: [
            { id: 45, title: 'Research and propose new features for Advanced Tools section.', assignedTo: [{ name: 'Md. Noyon Hassan', role: 'founder' }, { name: 'Md Omor Faruque Abir', role: 'ceo' }], duration: '10 Days', deadline: 'Oct 04, 2025' },
        ]
    }
];
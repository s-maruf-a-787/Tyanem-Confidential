// src/data/team.js
import companyLogo from '../components/assets/image/tyanemLogo.png';
import youtube from '../components/assets/image/youtube.png';
import twitter from '../components/assets/image/twitter.png';
import communication from '../components/assets/image/communication.png';

export const teamMembers = [
        {
        name: 'Tyanem',
        role: 'company',
        title: 'Tyanem Authority Inc.',
        description: 'Oversees all technical development, architecture, and DevOps. Leads the research and implementation of core features.',
        label: 'Founding member financial overview',
        icon: companyLogo,
        isImage: true,
        hidden: true
    },
    {
        name: 'Md. Noyon Hassan',
        role: 'founder',
        title: 'Founder & Tech Lead',
        description: 'Oversees all technical development, architecture, and DevOps. Leads the research and implementation of core features.',
        label: 'Founding member financial overview',
        icon: youtube,
        isImage: true
    },
    {
        name: 'Sheikh Maruf Ahammed',
        role: 'cofounder',
        title: 'Co-Founder & Lead QA',
        description: 'Manages financial operations, company accounts, and leads all quality assurance and testing efforts to ensure a bug-free product.',
        label: 'Co-founding member financial data',
        icon: twitter,
        isImage: true 
    },
    {
        name: 'Md Omor Faruque Abir',
        role: 'ceo',
        title: 'CEO & Lead Business Analyst',
        description: 'Drives the company\'s strategic vision, manages partnerships, and translates business requirements into technical specifications.',
        label: 'Chief Executive Officer finances',
        icon: communication,
        isImage: true
    },
    // Add other team members here if you have them
];
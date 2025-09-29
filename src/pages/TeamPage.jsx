// src/pages/TeamPage.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom'; // ✨ NEW: Import for navigation
import SettingsCard from '../components/ui/SettingsCard';
import { teamMembers } from '../data/team';
import { Users } from 'lucide-react';
import { useFilterStore } from '../store/filterStore'; // ✨ NEW: Import filter store

const TeamMemberCard = ({ member }) => {
    const navigate = useNavigate();
    const { selectedMemberName, setSelectedMember } = useFilterStore();
    const isActive = selectedMemberName === member.name;

    const handleFilterClick = () => {
        setSelectedMember(member.name);
        navigate('/'); // Navigate to the dashboard to see the filtered results
    };

    const getRoleStyles = (role) => {
        if (role === 'founder') return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300';
        if (role === 'cofounder') return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300';
        if (role === 'ceo') return 'bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-900/50 dark:text-fuchsia-300';
        return 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300';
    };

    return (
        // ✨ NEW: Made the card a clickable button and added active styles
        <button
            onClick={handleFilterClick}
            className={`bg-card p-6 rounded-lg border text-center shadow-sm hover:shadow-lg transition-all duration-300 w-full
            ${isActive ? 'border-primary ring-2 ring-primary' : 'border-border'}`}
        >
            <h3 className="text-xl mb-3 font-bold text-foreground">{member.name}</h3>
            <div className={`w-max mx-auto  px-4 py-1 text-xs font-semibold rounded-full ${getRoleStyles(member.role)}`}>
                {member.title}
            </div>
            
            <p className="mt-2 text-sm text-muted-foreground">{member.description}</p>
        </button>
    );
}

const TeamPage = () => {
    const visibleTeamMembers = teamMembers.filter(member => !member.hidden);
    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <SettingsCard title="The Tyanem Authority Team" icon={Users}>
                <p className="text-muted-foreground mb-6 -mt-2">Select a team member to view their assigned tasks.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {visibleTeamMembers.map(member => (
                        <TeamMemberCard key={member.name} member={member} />
                    ))}
                </div>
            </SettingsCard>
        </motion.div>
    );
};

export default TeamPage;
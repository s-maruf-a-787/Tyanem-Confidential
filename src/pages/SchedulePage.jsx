// src/pages/SchedulePage.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Clock, Target, Users, Zap, BrainCircuit } from 'lucide-react';
import SettingsCard from '../components/ui/SettingsCard';

// --- NEW DATA for the Flexible Student-Founder Sprint Model ---
const scheduleData = [
    {
        id: 1, day: 'Monday', theme: 'Asynchronous Kickoff', events: [
            { time: 'Morning', title: 'Async Weekly Goal Check-in', desc: 'Post individual goals for the week in the group chat, aligning with the main sprint objective.' },
            { time: 'Flexible', title: 'Individual Task Work', desc: 'Fit focused work sessions between classes and studies. Prioritize assigned tasks.' },
        ]
    },
    {
        id: 2, day: 'Tuesday', theme: 'Flexible Work & Study', events: [
            { time: 'All Day', title: 'Individual Task Work', desc: 'Continue making progress on tasks. Communicate any blockers in the chat.' },
            { time: 'Evening', title: 'University Study Block', desc: 'Dedicated time for academic responsibilities.' },
        ]
    },
    {
        id: 3, day: 'Wednesday', theme: 'Mid-Week Progress Check', events: [
            { time: 'All Day', title: 'Individual Task Work', desc: 'Aim to complete the bulk of individual tasks before Thursday\'s meeting.' },
            { time: 'Evening', title: 'Prep for Sprint Review', desc: 'Organize completed work and prepare notes for the team sync.' },
        ]
    },
    {
        id: 4, day: 'Thursday', theme: 'Strategy & Review Night', events: [
            { time: 'Daytime', title: 'Light Tasks & University Work', desc: 'Focus on studies and wrap up any small remaining tasks.' },
            { time: '9:00 PM', title: 'Weekly Sprint Review & Planning', desc: 'The main team meeting. Review this week\'s progress, demo work, and plan the next sprint in detail.' },
        ]
    },
    {
        id: 5, day: 'Friday', theme: 'Deep Work & Collaboration Night', events: [
            { time: 'Daytime', title: 'University & Rest', desc: 'Prepare for a productive night of focused work.' },
            { time: '9:00 PM onwards', title: 'Team Power Session', desc: 'The main collaborative work block. Tackle complex problems, pair program, and integrate features together.' },
        ]
    },
    {
        id: 6, day: 'Saturday', theme: 'Wrap-up & Testing', events: [
            { time: 'Flexible', title: 'Task Wrap-up', desc: 'Finalize any remaining work from the Friday power session.' },
            { time: 'Afternoon', title: 'QA & Testing', desc: 'Individually test the week\'s new features and report bugs.' },
        ]
    },
    {
        id: 0, day: 'Sunday', theme: 'Recharge & Plan Ahead', events: [ // Note: JS Date Sunday is 0
            { time: 'All Day', title: 'Rest & University Prep', desc: 'Recharge for the week ahead. Prioritize personal time and university work.' },
            { time: 'Evening', title: 'Personal Weekly Review', desc: 'Briefly review the backlog and think about priorities for the upcoming week.' },
        ]
    },
];

const rolesData = [
    { role: 'Product Management', name: 'Md Omor Faruque Abir (CEO)', desc: 'Represents the stakeholders. Defines the features and the priority of the work (The "What" and "Why").' },
    { role: 'Scrum Master', name: 'Sheikh Maruf Ahammed (Co-Founder)', desc: 'Facilitates the process and removes impediments. Ensures the team follows the Agile framework (The "How").' },
    { role: 'Development Team', name: 'Md. Noyon Hassan (Tech Lead)', desc: 'The expert who builds the product. Self-organizes to determine how to accomplish the work (The "Builder").' },
];

// --- COMPONENTS ---
const DayCard = ({ day, isToday }) => (
    <div className={`rounded-lg p-4 transition-all duration-300 h-full flex flex-col ${isToday ? 'bg-primary/10 border-2 border-primary' : 'bg-card border border-border'}`}>
        <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">{day.day}</h3>
            {isToday && <span className="text-xs font-bold text-primary animate-pulse">TODAY</span>}
        </div>
        <p className={`text-sm font-semibold mb-4 flex-shrink-0 ${isToday ? 'text-primary' : 'text-muted-foreground'}`}>{day.theme}</p>
        <div className="space-y-3 mt-auto">
            {day.events.map(event => (
                <div key={event.time} className="flex items-start gap-3">
                    <Clock className="w-4 h-4 mt-0.5 text-muted-foreground flex-shrink-0" />
                    <div>
                        <p className="font-semibold text-sm leading-tight">{event.time} - {event.title}</p>
                        <p className="text-xs text-muted-foreground">{event.desc}</p>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

// --- MAIN PAGE ---
const SchedulePage = () => {
    const [currentDay, setCurrentDay] = useState(new Date().getDay());

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentDay(new Date().getDay());
        }, 60000);
        return () => clearInterval(timer);
    }, []);

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <SettingsCard title="Flexible Weekly Sprint Schedule" icon={CalendarDays}>
                <div className="mb-8">
                    <p className="text-muted-foreground mb-4">
                        This schedule is designed for our student-founder lifestyle. It prioritizes flexibility during the week and concentrates deep, collaborative work into our most available nights, ensuring we make consistent progress while balancing our university studies.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {scheduleData.sort((a, b) => a.id - b.id || a.day.localeCompare(b.day)).map(day => ( // Sort to ensure Sunday (id 0) is last
                        <DayCard key={day.id} day={day} isToday={currentDay === day.id} />
                    ))}
                </div>

                <div className="mt-12">
                    <div className="flex items-center gap-3 mb-4">
                        <Users className="w-6 h-6 text-primary" />
                        <h3 className="text-xl font-semibold">Sprint Roles & Responsibilities</h3>
                    </div>
                    <div className="space-y-4">
                        {rolesData.map(role => (
                            <div key={role.role} className="p-4 bg-card border border-border rounded-lg">
                                <p className="font-bold">{role.role}: <span className="font-medium text-primary">{role.name}</span></p>
                                <p className="text-sm text-muted-foreground mt-1">{role.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-12">
                    <div className="flex items-center gap-3 mb-4">
                        <BrainCircuit className="w-6 h-6 text-primary" />
                        <h3 className="text-xl font-semibold">Our Keys to Success</h3>
                    </div>
                    <ul className="list-disc list-inside text-muted-foreground space-y-2">
                        <li><strong>Asynchronous First:</strong> Communicate progress and blockers immediately in the chat. Don't wait for meetings.</li>
                        <li><strong>Protect Thursday & Friday Nights:</strong> These are our most critical collaboration times. Prioritize being available and prepared.</li>
                        <li><strong>University is a Priority:</strong> Use the flexible days to stay on top of your studies. A balanced founder is a better founder.</li>
                    </ul>
                </div>

            </SettingsCard>
        </motion.div>
    );
};

export default SchedulePage;
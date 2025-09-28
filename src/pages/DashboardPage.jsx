// src/pages/DashboardPage.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, LayoutDashboard, ChevronDown, Check } from 'lucide-react';
import SettingsCard from '../components/ui/SettingsCard';
import { sections } from '../data/tasks';
import { useFilterStore } from '../store/filterStore';
import { useCompleteTaskStore } from '../store/completeTaskStore';

// --- SUB-COMPONENTS for the new UI ---

const CompactTaskItem = ({ task }) => {
    const { completedTaskIds, toggleTaskCompletion } = useCompleteTaskStore();
    const isCompleted = completedTaskIds.includes(task.id);

    return (
        <div className="flex items-center gap-3 py-3 border-b border-border/70 dark:border-border/50 last:border-b-0">
            <button
                onClick={() => toggleTaskCompletion(task.id)}
                aria-label={`Mark task as ${isCompleted ? 'incomplete' : 'complete'}`}
                className={`flex-shrink-0 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors ${isCompleted ? 'bg-primary border-primary' : 'border-border hover:border-primary'
                    }`}
            >
                {isCompleted && <Check className="w-3.5 h-3.5 text-primary-foreground" />}
            </button>
            <span className={`flex-grow text-sm font-medium ${isCompleted ? 'line-through text-muted-foreground' : ''}`}>
                {task.title}
            </span>
            <span className="text-xs font-mono text-muted-foreground whitespace-nowrap">{task.deadline}</span>
        </div>
    );
};

const CategoryCard = ({ section, isExpanded, onToggle }) => {
    const { completedTaskIds } = useCompleteTaskStore();
    const completedCount = section.tasks.filter(t => completedTaskIds.includes(t.id)).length;
    const totalTasksInSection = section.tasks.length;

    return (
        <div className="bg-card border border-border rounded-lg overflow-hidden transition-shadow hover:shadow-md">
            <button
                onClick={onToggle}
                className="w-full flex items-center justify-between p-4 bg-card hover:bg-muted/50 transition-colors"
            >
                <div className="flex items-center gap-3 text-left">
                    <span className="font-bold text-foreground">{section.title}</span>
                    <span className="text-xs font-semibold bg-muted text-muted-foreground rounded-full px-2 py-0.5">
                        {completedCount} / {totalTasksInSection} Done
                    </span>
                </div>
                <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                >
                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                </motion.div>
            </button>
            <AnimatePresence initial={false}>
                {isExpanded && (
                    <motion.section
                        key="content"
                        initial="collapsed"
                        animate="open"
                        exit="collapsed"
                        variants={{
                            open: { opacity: 1, height: 'auto' },
                            collapsed: { opacity: 0, height: 0 }
                        }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="px-4"
                    >
                        {section.tasks.map(task => (
                            <CompactTaskItem key={task.id} task={task} />
                        ))}
                    </motion.section>
                )}
            </AnimatePresence>
        </div>
    );
};


// --- MAIN DASHBOARD PAGE ---

const DashboardPage = () => {
    const { selectedMemberName, clearFilter } = useFilterStore();
    const [expandedSections, setExpandedSections] = useState([]);

    const handleToggleSection = (sectionId) => {
        setExpandedSections(prev =>
            prev.includes(sectionId)
                ? prev.filter(id => id !== sectionId)
                : [...prev, sectionId]
        );
    };

    const expandAll = () => setExpandedSections(sections.map(s => s.id));
    const collapseAll = () => setExpandedSections([]);

    const filteredSections = selectedMemberName
        ? sections.map(section => ({
            ...section,
            tasks: section.tasks.filter(task =>
                task.assignedTo.some(member => member.name === selectedMemberName)
            ),
        })).filter(section => section.tasks.length > 0)
        : sections;

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <SettingsCard title="Project Dashboard" icon={LayoutDashboard}>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    {selectedMemberName ? (
                        <div className="flex items-center bg-primary/10 p-2 rounded-lg">
                            <p className="text-sm font-semibold text-primary">
                                Showing tasks for: <strong>{selectedMemberName}</strong>
                            </p>
                            <button onClick={clearFilter} className="ml-2 p-1 hover:bg-primary/20 rounded-full" aria-label="Clear filter">
                                <X size={16} className="text-primary" />
                            </button>
                        </div>
                    ) : (
                        <p className="text-muted-foreground">An overview of all project tasks by category.</p>
                    )}

                    {/* ✨ UI: Restyled Expand/Collapse buttons */}
                    <div className="flex items-center gap-2 bg-muted p-1 rounded-full border border-border">
                        <button
                            onClick={expandAll}
                            className="px-4 py-1.5 text-xs font-semibold text-foreground bg-card rounded-full shadow-sm hover:bg-background"
                        >
                            Expand All
                        </button>
                        <button
                            onClick={collapseAll}
                            className="px-4 py-1.5 text-xs font-semibold text-foreground bg-card rounded-full shadow-sm hover:bg-background"
                        >
                            Collapse All
                        </button>
                    </div>
                </div>

                {/* ✨ FIX: Added lg:items-start to prevent grid items from stretching */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:items-start">
                    {filteredSections.map(section => (
                        <CategoryCard
                            key={section.id}
                            section={section}
                            isExpanded={expandedSections.includes(section.id)}
                            onToggle={() => handleToggleSection(section.id)}
                        />
                    ))}
                </div>
            </SettingsCard>
        </motion.div>
    );
};

export default DashboardPage;
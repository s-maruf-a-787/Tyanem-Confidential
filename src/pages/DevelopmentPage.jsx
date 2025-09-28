// src/pages/DevelopmentPage.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Check, Code, X } from 'lucide-react';
import SettingsCard from '../components/ui/SettingsCard';
import { sections } from '../data/tasks';
import { useCompleteTaskStore } from '../store/completeTaskStore';
import { useFilterStore } from '../store/filterStore';

const TaskItem = ({ task }) => {
    const { completedTaskIds, toggleTaskCompletion } = useCompleteTaskStore();
    const isCompleted = completedTaskIds.includes(task.id);

    const getTagStyles = (role) => {
        if (role === 'founder') return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300';
        if (role === 'cofounder') return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300';
        if (role === 'ceo') return 'bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-900/50 dark:text-fuchsia-300';
        return 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300';
    };

    return (
        <div className={`task-card ${isCompleted ? 'opacity-50' : ''}`}>
            <div className="task-card-header">
                <div className="task-card-content">
                    <button
                        onClick={() => toggleTaskCompletion(task.id)}
                        className={`flex-shrink-0 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${isCompleted ? 'bg-primary border-primary' : 'border-border hover:border-primary'
                            }`}
                        aria-label={`Mark task as ${isCompleted ? 'incomplete' : 'complete'}`}
                    >
                        {isCompleted && <Check className="w-4 h-4 text-primary-foreground" />}
                    </button>
                    <h3 className={`task-card-title ${isCompleted ? 'line-through' : ''}`}>{task.title}</h3>
                </div>
                <span className="task-card-deadline">{task.deadline}</span>
            </div>
            <div className="task-card-footer">
                <div className="task-card-assigned-tags">
                    {task.assignedTo.map((member, index) => (
                        <div key={index} className={`px-2.5 py-1 text-xs font-semibold rounded-full ${getTagStyles(member.role)}`}>
                            {member.name}
                        </div>
                    ))}
                </div>
                <div className="text-sm text-muted-foreground">
                    Duration: <strong>{task.duration}</strong>
                </div>
            </div>
        </div>
    );
};

const DevelopmentPage = () => {
    const { selectedMemberName, clearFilter } = useFilterStore();
    const devSection = sections.find(sec => sec.id === 'development');

    const filteredTasks = selectedMemberName
        ? devSection.tasks.filter(task =>
            task.assignedTo.some(member => member.name === selectedMemberName)
        )
        : devSection.tasks;

    if (!devSection) return <div>Section not found.</div>;

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <SettingsCard title={devSection.title} icon={Code}>
                {selectedMemberName && (
                    <div className="flex items-center justify-between bg-primary/10 p-4 rounded-lg mb-6">
                        <p className="text-sm font-semibold text-primary">
                            Showing tasks for: <strong>{selectedMemberName}</strong>
                        </p>
                        <button onClick={clearFilter} className="flex items-center gap-1.5 text-sm text-primary font-bold hover:underline">
                            <X size={16} /> Clear Filter
                        </button>
                    </div>
                )}

                {devSection.note && !selectedMemberName && <p className="mb-4 italic text-muted-foreground">{devSection.note}</p>}

                {filteredTasks.length > 0 ? (
                    <div>
                        {filteredTasks.map((task) => (
                            <TaskItem key={task.id} task={task} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-10">
                        <p className="text-muted-foreground">No tasks found for {selectedMemberName} in this section.</p>
                    </div>
                )}
            </SettingsCard>
        </motion.div>
    );
};

export default DevelopmentPage;
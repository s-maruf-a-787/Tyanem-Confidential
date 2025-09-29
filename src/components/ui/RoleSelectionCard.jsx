// src/components/ui/RoleSelectionCard.jsx
import React from 'react';
import { motion } from 'framer-motion';

    const OptionItem = ({ option, isSelected, onSelect, className = '' }) => {
    const handleClick = () => {
        onSelect(option.role);
    };

    const getRoleStyles = (role) => {
        if (role === 'company') return 'bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300';
        if (role === 'founder') return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300';
        if (role === 'cofounder') return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300';
        if (role === 'ceo') return 'bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-900/50 dark:text-fuchsia-300';
        return 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300';
    };
    return (
        <motion.button
            onClick={handleClick}
            className={`w-full p-4 rounded-lg border text-left transition-all duration-300 hover:shadow-md 
                ${isSelected 
                    ? 'border-primary bg-primary/5 ring-2 ring-primary shadow-sm' 
                    : 'border-border bg-card hover:border-primary/50'
                } ${className}`}
            role="radio"
            aria-checked={isSelected}
            tabIndex={0}
        >
            <div className="flex items-center justify-between">
                <div className="flex-1">
                    <h3 className={`w-max px-4 py-1.5 mb-1 text-lg font-semibold rounded-full ${getRoleStyles(option.role)}`}> 
                        {option.title} 
                    </h3>
                    {option.label && (
                        <p className="px-1.5 text-xs text-muted-foreground">
                            {option.label}
                        </p>
                    )}
                </div>
                {option.icon && (
                    <div className={`ml-3 p-1 rounded-full ${isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                        {option.isImage ? (
                            <img src={option.icon} alt={option.name} className="w-12 h-12 rounded-full object-cover" />
                        ) : (
                           <option.icon className="w-full h-full" />
                        )}
                    
                    </div>
                )}
            </div>
            {isSelected && (
                <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    className="mt-4 h-0.5 bg-gradient-to-r from-primary via-primary to-primary/50 rounded-full"
                />
            )}
        </motion.button>
    );
};

const Option = ({ 
    title, description, options = [], selectedRole, onSelectionChange,
    icon: Icon, className = '',
    layout = 'grid' // 'grid' or 'list'
}) => {
    const gridClasses = layout === 'grid' 
        ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'
        : 'space-y-3';

    return (
        <div className={`bg-card border border-border rounded-xl shadow-sm p-6 lg:p-8 ${className}`}>
            {title && (
                <div className="flex items-center gap-4 mb-6">
                    {Icon && (
                        <div className="flex-shrink-0 p-3 bg-primary/10 rounded-lg">
                            <Icon className="w-6 h-6 text-primary" />
                        </div>
                    )}
                    <div>
                        <h2 className="text-2xl font-bold text-foreground">{title}</h2>
                        {description && (
                            <p className="text-sm text-muted-foreground mt-1">{description}</p>
                        )}
                    </div>
                </div>
            )}
            
            <div className={gridClasses} role="radiogroup" aria-label={title}>
                {options.map((option) => (
                    <OptionItem
                        key={option.role}
                        option={option}
                        isSelected={selectedRole === option.role}
                        onSelect={onSelectionChange}
                    />
                ))}
            </div>
            
            {options.length === 0 && (
                <div className="text-center py-8">
                    <p className="text-muted-foreground">No options available</p>
                </div>
            )}
        </div>
    );
};

export default Option;
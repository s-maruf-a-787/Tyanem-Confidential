// src/components/ui/Option.jsx
import React from 'react';

const OptionItem = ({ option, isSelected, onSelect, className = '' }) => {
    const handleClick = () => {
        onSelect(option.value);
    };

    return (
        <button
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
                    <h3 className="text-sm font-semibold text-foreground mb-1">
                        {option.label}
                    </h3>
                    {option.description && (
                        <p className="text-xs text-muted-foreground">
                            {option.description}
                        </p>
                    )}
                </div>
                {option.icon && (
                    <div className={`ml-3 p-2 rounded-md ${isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                        <option.icon className="w-4 h-4" />
                    </div>
                )}
            </div>
            {isSelected && (
                <div className="mt-2 w-full h-0.5 bg-gradient-to-r from-primary to-primary/50 rounded-full" />
            )}
        </button>
    );
};

const Option = ({ 
    title, 
    description,
    options = [], 
    selectedValue, 
    onSelectionChange,
    icon: Icon,
    className = '',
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
                        key={option.value}
                        option={option}
                        isSelected={selectedValue === option.value}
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
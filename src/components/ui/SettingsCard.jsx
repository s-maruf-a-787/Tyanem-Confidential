// src/components/ui/SettingsCard.jsx
import React from 'react';

const SettingsCard = ({ title, icon: Icon, children, className }) => {
    return (
        // ✨ NEW: Softer shadow, consistent padding, and modern styling
        <div className={`bg-card border border-border rounded-xl shadow-sm p-6 lg:p-8 ${className}`}>
            {title && (
                <div className="flex items-center gap-4 mb-6">
                    {Icon && (
                        <div className="flex-shrink-0 p-3 bg-primary/10 rounded-lg">
                            <Icon className="w-6 h-6 text-primary" />
                        </div>
                    )}
                    <h2 className="text-2xl font-bold text-foreground">{title}</h2>
                </div>
            )}
            <div>
                {children}
            </div>
        </div>
    );
};

export default SettingsCard;
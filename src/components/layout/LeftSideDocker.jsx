// src/components/layout/LeftSideDocker.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard, Scale, Brush, Code, Server, FileText, FlaskConical, Users, CalendarDays, LogOut, Wallet
} from 'lucide-react';
import TyanemLogo from '/Tyanem_Logo.svg';
import { useAuth } from '../../context/AuthContext';

const Tooltip = ({ text, children }) => (
    <div className="relative group flex items-center">
        {children}
        <span className="absolute left-full ml-4 whitespace-nowrap bg-foreground text-background text-xs font-semibold rounded-md py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-50">
            {text}
        </span>
    </div>
);

const LeftSideDocker = ({ onLinkClick = () => { } }) => {
    const location = useLocation();
    const { logout } = useAuth();
    const mainNavLinks = [
        { to: "/team", icon: Users, text: "Team" },
        { to: "/account-info", icon: Wallet, text: "Account Info" },
        { to: "/schedule", icon: CalendarDays, text: "Schedule" },
        { to: "/", icon: LayoutDashboard, text: "Dashboard" },
        { to: "/legal", icon: Scale, text: "Legal & Admin" },
        { to: "/branding", icon: Brush, text: "Branding" },
        { to: "/development", icon: Code, text: "Development" },
        { to: "/internal-systems", icon: Server, text: "Internal Systems" },
        { to: "/policy", icon: FileText, text: "Policies" },
        { to: "/research", icon: FlaskConical, text: "R&D" },
    ];

    const iconButtonBaseClass = "p-3 rounded-full transition-all duration-200 hover:scale-110";
    const iconButtonActiveClass = "bg-primary text-primary-foreground";
    const iconButtonInActiveClass = "bg-muted hover:bg-border";

    return (
        <aside>
            <div className="flex flex-col items-center gap-3 bg-card border border-border shadow-lg rounded-full p-2.5">
                <Tooltip text="Dashboard">
                    <Link to="/" onClick={onLinkClick} className="block hover:bg-muted rounded-full transition-all duration-200 hover:scale-110">
                        <img src={TyanemLogo} alt="Tyanem Logo" className="w-10 h-10" />
                    </Link>
                </Tooltip>

                <hr className="w-full border-border/80" />
                <Tooltip text="Logout">
                    <button
                        onClick={logout}
                        className={`${iconButtonBaseClass} ${iconButtonInActiveClass} hover:bg-destructive/10 hover:text-destructive`}
                        aria-label="Logout"
                    >
                        <LogOut className="w-5 h-5" />
                    </button>
                </Tooltip>

                {mainNavLinks.map(link => {
                    const isActive = location.pathname === link.to;
                    return (
                        <Tooltip key={link.to} text={link.text}>
                            <Link to={link.to} onClick={onLinkClick} className={`${iconButtonBaseClass} relative ${isActive ? iconButtonActiveClass : iconButtonInActiveClass}`} aria-label={link.text}>
                                <link.icon className="w-5 h-5" />
                            </Link>
                        </Tooltip>
                    );
                })}
            </div>
        </aside>
    );
};

export default LeftSideDocker;
// src/components/layout/TopDocker.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sun, Moon } from 'lucide-react';
import SearchModal from './SearchModal';
import LeftSideDocker from './LeftSideDocker';
import { useTheme } from '../../hooks/theme';

const MobileMenuIcon = ({ onClick }) => (
    <button onClick={onClick} className="flex flex-col justify-around w-7 h-7 p-0.5 rounded-sm focus:outline-none active:scale-90 transition-transform duration-150">
        <span className="block h-[2px] w-full bg-[#A8D5A2] rounded-full"></span>
        <span className="block h-[2px] w-full bg-[#FFD1A6] rounded-full"></span>
        <span className="block h-[2px] w-full bg-[#AFCBFF] rounded-full"></span>
        <span className="block h-[2px] w-full bg-[#A6E3E9] rounded-full"></span>
    </button>
);

const TopDocker = () => {
    const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
    const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 1024);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <>
            <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

            <AnimatePresence>
                {isMobile && isMobileNavOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            onClick={() => setIsMobileNavOpen(false)}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
                        />
                        <motion.div
                            className="fixed top-1/2 left-4 z-50"
                            initial={{ opacity: 0, x: "-100%", y: "-50%" }}
                            animate={{ opacity: 1, x: 0, y: "-50%" }}
                            exit={{ opacity: 0, x: "-100%", y: "-50%" }}
                            transition={{ type: 'spring', damping: 20, stiffness: 180 }}
                        >
                            <LeftSideDocker onLinkClick={() => setIsMobileNavOpen(false)} />
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            <header className="w-full bg-card/80 backdrop-blur-sm border-b border-border z-30 sticky top-0">
                <div className="container mx-auto px-4">
                    <div className="py-3 flex items-center justify-between h-16">
                        {isMobile ? (
                            <MobileMenuIcon onClick={() => setIsMobileNavOpen(true)} />
                        ) : (
                            <div className="text-lg font-bold">Tyanem Authority Assignments Dashboard</div>
                        )}

                        <div className="flex items-center gap-4">
                            <button onClick={toggleTheme} className="p-2 rounded-full bg-muted hover:bg-border transition-colors" aria-label="Toggle theme">
                                {theme === 'light' ? <Moon className="w-5 h-5 text-foreground" /> : <Sun className="w-5 h-5 text-foreground" />}
                            </button>
                            <button onClick={() => setIsSearchOpen(true)} className="p-2 rounded-full bg-muted hover:bg-border transition-colors" aria-label="Open search">
                                <Search className="w-5 h-5 text-foreground" />
                            </button>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
};

export default TopDocker;
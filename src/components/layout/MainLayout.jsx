// src/components/layout/MainLayout.jsx

import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import TopDocker from './TopDocker';
import LeftSideDocker from './LeftSideDocker';
import { useTheme } from '../../hooks/theme'; // ✨ NEW: Import useTheme

const MainLayout = () => {
    useTheme(); // ✨ NEW: Initialize theme hook
    const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 1024);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground">
            <TopDocker />
            <div className="container mx-auto flex flex-1 w-full px-4 gap-x-8">
                {!isMobile && (
                    <div className="w-auto flex-shrink-0 sticky top-24 self-start z-40">
                        <LeftSideDocker />
                    </div>
                )}
                <main className="flex-1 min-w-0 py-6 md:py-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default MainLayout;
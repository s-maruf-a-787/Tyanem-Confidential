import React from 'react';
import { motion } from 'framer-motion';
import TyanemLogo from '/Tyanem_Logo.svg';

// Added 'message' prop to display dynamic loading text
const Preloader = ({ message }) => {
    return (
        <motion.div
            className="fixed inset-0 bg-background flex flex-col justify-center items-center z-[100]"
            initial={{ opacity: 1 }}
            // 'animate' prop is not needed here as 'initial' sets the starting state
            exit={{ opacity: 0, transition: { duration: 0.8 } }} // Reduced duration for a quicker exit
        >
            <div className="flex flex-col items-center gap-4">
                <img
                    src={TyanemLogo}
                    alt="Tyanote Loading..."
                    className="w-24 h-24" // Moved animate-spin here from App.jsx
                />
                {/* Conditionally render the message if it exists */}
                {message && <p className="text-sm text-muted-foreground">{message}</p>}
            </div>

            <div className="absolute bottom-10 flex flex-col items-center gap-2">
                <div className="flex items-center justify-center gap-2">
                    <p className="text-sm text-muted-foreground italic">Developed by Tyanem Authority</p>
                </div>
            </div>
        </motion.div>
    );
};

export default Preloader;
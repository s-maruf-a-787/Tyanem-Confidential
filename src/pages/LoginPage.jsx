// src/pages/LoginPage.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import TyanemLogo from '/Tyanem_Logo.svg';

// --- Animation Variants ---
const pageVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.5,
            ease: [0.6, -0.05, 0.01, 0.99],
            staggerChildren: 0.1,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: 'easeOut' },
    },
};

// --- SVG Icons ---
const EyeIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-muted-foreground"><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639l4.443-5.558a1.012 1.012 0 011.59 0l4.443 5.558a1.012 1.012 0 010 .639l-4.443 5.558a1.012 1.012 0 01-1.59 0l-4.443-5.558z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>);
const EyeSlashIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-muted-foreground"><path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.774 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.243 4.243L6.228 6.228" /></svg>);

const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const { login } = useAuth();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        // Using the original login logic from your context
        const result = login(username, password);
        if (!result.success) {
            setError(result.message);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
            <motion.div
                className="w-full max-w-md bg-card border border-border rounded-xl shadow-lg p-8 space-y-6"
                variants={pageVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.div className="text-center" variants={itemVariants}>
                    <img src={TyanemLogo} alt="Tyanem Logo" className="w-16 h-16 mx-auto mb-4" />
                    <h1 className="text-2xl font-bold text-foreground">Welcome Back</h1>
                    <p className="text-muted-foreground text-sm mt-1">Sign in to access the Tyanem Dashboard</p>
                </motion.div>

                <AnimatePresence>
                    {error && (
                        <motion.p
                            className="bg-destructive/10 border border-destructive/20 text-destructive text-sm p-3 rounded-md text-center"
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                        >
                            {error}
                        </motion.p>
                    )}
                </AnimatePresence>

                <motion.form onSubmit={handleSubmit} className="space-y-4" variants={itemVariants}>
                    <div>
                        <label htmlFor="username" className="block text-sm font-medium text-foreground mb-1">Username</label>
                        <input
                            type="email"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full px-3 py-2 bg-muted border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                            required
                        />
                    </div>
                    <div>
                        <div className="flex justify-between items-center mb-1">
                            <label htmlFor="password" className="block text-sm font-medium text-foreground">Password</label>
                            <Link to="/forgot-password" className="text-sm text-primary hover:underline">Forgot Password?</Link>
                        </div>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-3 py-2 pr-10 bg-muted border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute inset-y-0 right-0 flex items-center justify-center w-10 h-full text-gray-500 rounded-r-md hover:bg-border/50"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
                            </button>
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-primary text-primary-foreground py-2.5 rounded-md font-semibold hover:bg-primary/90 transition transform active:scale-95"
                    >
                        Sign In
                    </button>
                </motion.form>

                <motion.p className="text-center text-sm text-muted-foreground pt-4" variants={itemVariants}>
                    Need access?{' '}
                    <Link to="/signup" className="font-semibold text-primary hover:underline">Request an account</Link>
                </motion.p>
            </motion.div>
        </div>
    );
};

export default LoginPage;
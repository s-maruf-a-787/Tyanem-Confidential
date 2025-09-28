// src/context/AuthContext.jsx
import React, { createContext, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(() => {
        // Check session storage to see if user was already logged in
        return sessionStorage.getItem('isAuthenticated') === 'true';
    });
    const navigate = useNavigate();

    const login = (username, password) => {
        const validUsernames = [
            'founder@tyanem.com',
            'co-founder@tyanem.com',
            'researcher@tyanem.com'
        ];
        const validPassword = 'tyanemauthority586';

        if (validUsernames.includes(username) && password === validPassword) {
            setIsAuthenticated(true);
            sessionStorage.setItem('isAuthenticated', 'true'); // Persist state in session
            navigate('/'); // Redirect to dashboard on successful login
            return { success: true };
        } else {
            return { success: false, message: 'Invalid username or password.' };
        }
    };

    const logout = () => {
        setIsAuthenticated(false);
        sessionStorage.removeItem('isAuthenticated');
        navigate('/login');
    };

    const value = { isAuthenticated, login, logout };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    return useContext(AuthContext);
};
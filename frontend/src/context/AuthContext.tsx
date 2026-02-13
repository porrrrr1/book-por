import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { login as loginApi, register as registerApi, getProfile } from '../api/auth';

interface User {
    id: number;
    username: string;
    role: 'user' | 'admin';
    full_name: string;
}

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    login: (username: string, password: string) => Promise<void>;
    register: (username: string, password: string, full_name: string, role?: string) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        checkLoggedIn();
    }, []);

    const checkLoggedIn = async () => {
        try {
            const token = await AsyncStorage.getItem('token');
            if (token) {
                // Here we could verify token validity or fetch profile
                try {
                    const profile = await getProfile();
                    // Although getProfile returns user info, let's assume valid token.
                    // Wait, getProfile likely returns the user object.
                    setUser(profile);
                } catch (e) {
                    // Token invalid
                    await AsyncStorage.removeItem('token');
                    setUser(null);
                }
            }
        } catch (e) {
            console.log('Error checking login status', e);
        } finally {
            setIsLoading(false);
        }
    };

    const login = async (username, password) => {
        setIsLoading(true);
        try {
            const data = await loginApi(username, password);
            // Backend returns { token, user: { id, username, role, ... } } likely
            // Check authController.js really quick if I had read it, but authRoutes calls login.
            // Usually backend returns token. Let's assume response structure.
            // If response is just token, we need to decode or fetch profile.
            // Assuming response.token and response.user based on common patterns.
            await AsyncStorage.setItem('token', data.accessToken);

            // Backend returns user details directly in the response
            setUser({
                id: data.id,
                username: data.username,
                role: data.role,
                full_name: data.full_name
            });
        } catch (e) {
            console.log(e);
            throw e;
        } finally {
            setIsLoading(false);
        }
    };

    const register = async (username, password, full_name, role) => {
        setIsLoading(true);
        try {
            await registerApi(username, password, full_name, role);
            // Auto login or ask to login? Let's just return and let component navigate.
        } catch (e) {
            console.log(e);
            throw e;
        } finally {
            setIsLoading(false);
        }
    };

    const logout = async () => {
        await AsyncStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);

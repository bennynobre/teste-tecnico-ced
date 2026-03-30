import { createContext, useState, useEffect, type ReactNode } from 'react';
import { jwtDecode } from 'jwt-decode';
import api from '../api/axios';

interface User {
    user_id: number;
    tipo?: 'PROFESSOR' | 'ALUNO'; 
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    login: (access_token: string, refresh_token: string) => void;
    logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const token = localStorage.getItem('access_token');
        if (token) {
            try {
                const decodedUser = jwtDecode<User>(token);
                setUser(decodedUser);
            } catch (error) {
                console.error("Token inválido");
                logout();
            }
        }
    }, []);

    const login = (access_token: string, refresh_token: string) => {
        localStorage.setItem('access_token', access_token);
        localStorage.setItem('refresh_token', refresh_token);
        const decodedUser = jwtDecode<User>(access_token);
        setUser(decodedUser);
    };

    const logout = () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
import { useState, useContext } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axios';
import { ThemeToggle } from '../components/ThemeToggle';

export function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => { 
        e.preventDefault();
        setError('');

        try {
            const response = await api.post('/auth/login', { email, password });
            const { access, refresh } = response.data;
            login(access, refresh);
            navigate('/dashboard');
        } catch (err) {
            setError('Usuário ou senha incorretos. Tente novamente.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-ced-light dark:bg-ced-dark transition-colors duration-300 px-4">
            
            <div className="absolute top-4 right-4">
                <ThemeToggle />
            </div>

            <div className="max-w-md w-full bg-white dark:bg-ced-darker rounded-xl shadow-lg p-8 space-y-6 transition-colors duration-300">
                
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-ced-blue dark:text-white">
                        Plataforma CED
                    </h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                        Faça login para acessar suas atividades
                    </p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Email
                        </label>
                        <input 
                            type="email" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-ced-green focus:border-ced-green outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors"
                            placeholder="Digite seu email"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Senha
                        </label>
                        <input 
                            type="password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-ced-green focus:border-ced-green outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors"
                            placeholder="••••••••"
                        />
                    </div>
                    
                    {error && (
                        <div className="text-red-500 text-sm text-center bg-red-50 dark:bg-red-900/30 p-2 rounded">
                            {error}
                        </div>
                    )}

                    <button 
                        type="submit" 
                        className="w-full py-3 px-4 bg-ced-green hover:bg-green-700 text-white font-bold rounded-lg shadow-md transition-colors duration-300 focus:ring-4 focus:ring-green-300 dark:focus:ring-green-800"
                    >
                        Entrar
                    </button>
                    <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-4">
                        Não tem uma conta? <Link to="/registro" className="text-ced-blue dark:text-blue-400 hover:underline font-semibold">Cadastre-se</Link>
                    </p>
                </form>
            </div>
        </div>
    );
}
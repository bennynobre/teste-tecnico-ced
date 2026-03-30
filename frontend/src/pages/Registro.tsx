import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { ThemeToggle } from '../components/ThemeToggle';

export function Registro() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [tipo, setTipo] = useState('ALUNO');
    const [erro, setErro] = useState('');
    
    const navigate = useNavigate();

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => { 
        e.preventDefault();
        setErro('');

        try {
            await api.post('/auth/register', { 
                email: email,
                username: email, 
                password: password, 
                tipo: tipo,
                turma: tipo === 'ALUNO' ? 1 : null 
            });
            
            alert('Conta criada com sucesso! Faça login para entrar.');
            navigate('/login');
        } catch (err: any) {
            setErro('Erro ao criar conta. Abra o console (F12) para ver o motivo exato!');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-ced-light dark:bg-ced-dark transition-colors duration-300 px-4">
            <div className="absolute top-4 right-4"><ThemeToggle /></div>

            <div className="max-w-md w-full bg-white dark:bg-ced-darker rounded-xl shadow-lg p-8 space-y-6">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-ced-blue dark:text-white">Criar Conta</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Junte-se à Plataforma CED</p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">E-mail</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-ced-green outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Senha</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-ced-green outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Eu sou:</label>
                        <select value={tipo} onChange={(e) => setTipo(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-ced-green outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                        >
                            <option value="ALUNO">Aluno</option>
                            <option value="PROFESSOR">Professor</option>
                        </select>
                    </div>
                    
                    {erro && <div className="text-red-500 text-sm text-center bg-red-50 dark:bg-red-900/30 p-2 rounded">{erro}</div>}

                    <button type="submit" className="w-full py-3 px-4 bg-ced-green hover:bg-green-700 text-white font-bold rounded-lg shadow-md transition-colors">
                        Cadastrar
                    </button>
                    
                    <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-4">
                        Já tem uma conta? <Link to="/login" className="text-ced-blue dark:text-blue-400 hover:underline font-semibold">Faça Login</Link>
                    </p>
                </form>
            </div>
        </div>
    );
}
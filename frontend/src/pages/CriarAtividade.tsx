import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { ThemeToggle } from '../components/ThemeToggle';

export function CriarAtividade() {
    const [titulo, setTitulo] = useState('');
    const [descricao, setDescricao] = useState('');
    const [dataEntrega, setDataEntrega] = useState('');
    const [turmaId, setTurmaId] = useState(''); 
    
    const navigate = useNavigate();

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            await api.post('/atividades', {
                titulo,
                descricao,
                data_entrega: dataEntrega, 
                turma: Number(turmaId) 
            });
            alert('Atividade criada com sucesso!');
            navigate('/dashboard'); 
        } catch (error) {
            console.error(error);
            alert('Erro ao criar atividade. Verifique se o ID da turma existe.');
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-ced-light dark:bg-ced-dark transition-colors duration-300 px-4 py-8">
            <div className="absolute top-4 right-4">
                <ThemeToggle />
            </div>

            <div className="max-w-lg w-full mx-auto bg-white dark:bg-ced-darker rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-ced-blue dark:text-white mb-6 text-center">
                    Criar Nova Atividade
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Título</label>
                        <input 
                            type="text" 
                            value={titulo} 
                            onChange={e => setTitulo(e.target.value)} 
                            required 
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-ced-green outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors"
                            placeholder="Ex: Prova de Matemática"
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Descrição</label>
                        <textarea 
                            value={descricao} 
                            onChange={e => setDescricao(e.target.value)} 
                            required 
                            rows={4}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-ced-green outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors resize-none"
                            placeholder="Descreva o que o aluno deve fazer..."
                        />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Data de Entrega</label>
                            <input 
                                type="datetime-local" 
                                value={dataEntrega} 
                                onChange={e => setDataEntrega(e.target.value)} 
                                required 
                                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-ced-green outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors"
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">ID da Turma</label>
                            <input 
                                type="number" 
                                value={turmaId} 
                                onChange={e => setTurmaId(e.target.value)} 
                                required 
                                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-ced-green outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors"
                                placeholder="Ex: 1"
                            />
                        </div>
                    </div>
                    
                    <div className="flex gap-4 pt-4">
                        <button 
                            type="button" 
                            onClick={() => navigate('/dashboard')} 
                            className="flex-1 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-bold rounded-lg transition-colors"
                        >
                            Cancelar
                        </button>
                        <button 
                            type="submit" 
                            className="flex-1 py-3 bg-ced-green hover:bg-green-700 text-white font-bold rounded-lg shadow-md transition-colors"
                        >
                            Salvar Atividade
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
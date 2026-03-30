import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axios';
import { ThemeToggle } from '../components/ThemeToggle';

interface Atividade {
    id: number;
    titulo: string;
    descricao: string;
    data_entrega: string;
    total_respostas?: number; 
    media_notas?: number | null; 
    total_alunos?: number; 
}

interface Resposta {
    id: number;
    atividade: number;
    nota?: number | null;
    feedback?: string | null;
}

export function Dashboard() {
    const { user, logout } = useContext(AuthContext);
    const [atividades, setAtividades] = useState<Atividade[]>([]);
    const [minhasRespostas, setMinhasRespostas] = useState<Resposta[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchData() {
            try {
                const reqAtividades = api.get('/me/atividades');
                
                const reqRespostas = user?.tipo === 'ALUNO' ? api.get('/me/respostas') : Promise.resolve({ data: [] });

                const [resAtividades, resRespostas] = await Promise.all([reqAtividades, reqRespostas]);

                setAtividades(resAtividades.data);
                setMinhasRespostas(resRespostas.data);
            } catch (error) {
                console.error("Erro ao buscar dados do painel", error);
            }
        }
        if (user) fetchData();
    }, [user]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleExcluir = async (id: number) => {
        const confirmar = window.confirm(
            'Tem certeza que deseja excluir esta atividade? Todas as respostas e notas dos alunos serão apagadas permanentemente!'
        );

        if (confirmar) {
            try {
                await api.delete(`/atividades/${id}/`);
                setAtividades(atividades.filter(atividade => atividade.id !== id));
            } catch (error) {
                console.error("Erro ao excluir atividade", error);
                alert('Erro ao excluir a atividade. Tente novamente.');
            }
        }
    };

    return (
        <div className="min-h-screen bg-ced-light dark:bg-ced-dark transition-colors duration-300 p-6">
            <header className="max-w-5xl mx-auto flex justify-between items-center bg-white dark:bg-ced-darker p-4 rounded-xl shadow-sm mb-8">
                <h1 className="text-2xl font-bold text-ced-blue dark:text-white">
                    Painel do {user?.tipo === 'PROFESSOR' ? 'Professor' : 'Aluno'}
                </h1>
                <div className="flex items-center gap-4">
                    <ThemeToggle />
                    <button onClick={handleLogout} className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-colors">
                        Sair
                    </button>
                </div>
            </header>

            <main className="max-w-5xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">Minhas Atividades</h2>
                    
                    {user?.tipo === 'PROFESSOR' && (
                        <button onClick={() => navigate('/criar-atividade')} className="px-4 py-2 bg-ced-green hover:bg-green-700 text-white font-bold rounded-lg shadow-md transition-colors">
                            + Criar Nova Atividade
                        </button>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {atividades.length === 0 ? (
                        <p className="text-gray-500 dark:text-gray-400 col-span-full text-center py-10">
                            Nenhuma atividade encontrada.
                        </p>
                    ) : (
                        atividades.map((atividade) => {
                            const respostaDoAluno = minhasRespostas.find(r => r.atividade === atividade.id);

                            return (
                                <div key={atividade.id} className="bg-white dark:bg-ced-darker p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col justify-between hover:shadow-md transition-shadow">
                                    <div>
                                        <h3 className="text-lg font-bold text-ced-blue dark:text-white mb-2">
                                            {atividade.titulo}
                                        </h3>
                                        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">
                                            {atividade.descricao}
                                        </p>
                                    </div>
                                    
                                    <div>
                                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-4 bg-gray-50 dark:bg-gray-800 p-2 rounded">
                                            <strong>Entrega:</strong> {new Date(atividade.data_entrega).toLocaleString('pt-BR')}
                                        </div>
                                        
                                      {user?.tipo === 'PROFESSOR' ? (
                                            <>
                                                <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700 rounded-lg">
                                                    <div className="flex justify-between text-sm mb-1">
                                                        <span className="text-gray-600 dark:text-gray-400 font-medium">Entregas:</span>
                                                        <span className="font-bold text-ced-blue dark:text-blue-300">
                                                            {atividade.total_respostas} / {atividade.total_alunos}
                                                        </span>
                                                    </div>
                                                    
                                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-3">
                                                        <div 
                                                            className="bg-ced-green h-2 rounded-full transition-all duration-500" 
                                                            style={{ 
                                                                width: `${atividade.total_alunos && atividade.total_alunos > 0 
                                                                    ? (atividade.total_respostas! / atividade.total_alunos) * 100 
                                                                    : 0}%` 
                                                            }}
                                                        ></div>
                                                    </div>
                                                    
                                                    <div className="flex justify-between text-sm">
                                                        <span className="text-gray-600 dark:text-gray-400 font-medium">Média da Turma:</span>
                                                        <span className={`font-bold ${
                                                            atividade.media_notas === null || atividade.media_notas === undefined 
                                                                ? 'text-gray-400 dark:text-gray-500'
                                                                : atividade.media_notas < 5 
                                                                    ? 'text-red-600 dark:text-red-400'
                                                                    : atividade.media_notas < 7 
                                                                        ? 'text-yellow-600 dark:text-yellow-400' 
                                                                        : 'text-green-600 dark:text-green-400'
                                                        }`}>
                                                            {atividade.media_notas !== null && atividade.media_notas !== undefined ? atividade.media_notas : '-'}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="flex gap-2">
                                                    <button onClick={() => navigate(`/respostas/${atividade.id}`)} className="flex-1 py-2 border-2 border-ced-blue text-ced-blue dark:text-blue-300 dark:border-blue-400 font-semibold rounded-lg hover:bg-ced-blue hover:text-white dark:hover:bg-blue-900 transition-colors">
                                                        Ver Respostas
                                                    </button>
                                                    <button onClick={() => handleExcluir(atividade.id)} className="py-2 px-4 bg-red-100 text-red-600 hover:bg-red-600 hover:text-white dark:bg-red-900/30 dark:text-red-400 font-semibold rounded-lg transition-colors" title="Excluir Atividade">
                                                        🗑️
                                                    </button>
                                                </div>
                                            </>
                                       ) : (
                                            respostaDoAluno ? (
                                                <div className="flex flex-col gap-2">
                                                    <span className="text-center py-2 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 font-bold rounded-lg cursor-not-allowed">
                                                        Entregue ✅
                                                    </span>
                                                    
                                                    {respostaDoAluno.nota !== null && respostaDoAluno.nota !== undefined ? (
                                                        <div className="flex flex-col gap-2 mt-2">
                                                            <span className={`text-center py-1 text-sm font-bold ${
                                                                respostaDoAluno.nota < 5 
                                                                    ? 'text-red-600 dark:text-red-400' 
                                                                    : respostaDoAluno.nota < 7 
                                                                        ? 'text-yellow-600 dark:text-yellow-400' 
                                                                        : 'text-green-600 dark:text-green-400'
                                                            }`}>
                                                                Sua Nota: {respostaDoAluno.nota}
                                                            </span>
                                                            
                                                            {respostaDoAluno.feedback && (
                                                                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-lg text-sm text-gray-700 dark:text-gray-300">
                                                                    💬 <strong>Feedback do Professor:</strong> <br/>
                                                                    {respostaDoAluno.feedback}
                                                                </div>
                                                            )}
                                                        </div>
                                                    ) : (
                                                        <>
                                                            <span className="text-center py-1 text-sm font-semibold text-yellow-600 dark:text-yellow-400">
                                                                ⏳ Aguardando correção
                                                            </span>
                                                            
                                                            {new Date() < new Date(atividade.data_entrega) && (
                                                                <button 
                                                                    onClick={() => navigate(`/responder/${atividade.id}?edit=true&respostaId=${respostaDoAluno.id}`)} 
                                                                    className="mt-2 w-full py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white font-semibold rounded-lg transition-colors text-sm"
                                                                >
                                                                    ✏️ Editar Resposta
                                                                </button>
                                                            )}
                                                        </>
                                                    )}
                                                </div>
                                            ) : (
                                                <button onClick={() => navigate(`/responder/${atividade.id}`)} className="w-full py-2 bg-ced-blue hover:bg-blue-800 text-white font-semibold rounded-lg transition-colors">
                                                    Responder
                                                </button>
                                            )
                                        )}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </main>
        </div>
    );
}
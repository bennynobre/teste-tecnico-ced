import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { ThemeToggle } from '../components/ThemeToggle';

interface Resposta {
    id: number;
    atividade: number;
    aluno: number; 
    aluno_nome?: string;
    texto_resposta: string;
    arquivo_anexo: string | null;
    nota?: string | number | null;
    feedback?: string | null; 
}

export function VerRespostas() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [respostas, setRespostas] = useState<Resposta[]>([]);
    const [carregando, setCarregando] = useState(true);
    
    const [notasDigitadas, setNotasDigitadas] = useState<{ [key: number]: string }>({});
    const [feedbacks, setFeedbacks] = useState<{ [key: number]: string }>({});

    async function fetchRespostas() {
        try {
            const response = await api.get(`/atividades/${id}/respostas/`);
            setRespostas(response.data);
        } catch (error) {
            console.error("Erro ao buscar respostas", error);
        } finally {
            setCarregando(false);
        }
    }

    useEffect(() => {
        fetchRespostas();
    }, [id]);

    const handleDarNota = async (respostaId: number) => {
        const nota = notasDigitadas[respostaId];
        if (!nota) return alert('Digite uma nota antes de enviar!');

        try {
            await api.patch(`/respostas/${respostaId}/`, { 
                nota: parseFloat(nota),
                feedback: feedbacks[respostaId] || "" 
            });
            alert('Nota e feedback atribuídos com sucesso!');
            fetchRespostas();
        } catch (error) {
            console.error(error);
            alert('Erro ao dar a nota. Verifique o console.');
        }
    };

    return (
        <div className="min-h-screen bg-ced-light dark:bg-ced-dark transition-colors duration-300 p-6">
            <header className="max-w-5xl mx-auto flex justify-between items-center bg-white dark:bg-ced-darker p-4 rounded-xl shadow-sm mb-8">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate('/dashboard')} className="text-ced-blue dark:text-blue-400 hover:underline font-semibold">
                        &larr; Voltar ao Painel
                    </button>
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-white border-l-2 border-gray-300 pl-4">
                        Entregas dos Alunos
                    </h1>
                </div>
                <ThemeToggle />
            </header>

            <main className="max-w-5xl mx-auto">
                {carregando ? (
                    <p className="text-center text-gray-500">Carregando respostas...</p>
                ) : respostas.length === 0 ? (
                    <p className="text-center py-12 text-gray-500">Nenhum aluno respondeu ainda.</p>
                ) : (
                    <div className="grid gap-6">
                        {respostas.map((resposta) => (
                            <div key={resposta.id} className="bg-white dark:bg-ced-darker p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                
                                <div className="flex-1 w-full">
                                    <h3 className="text-lg font-bold text-ced-blue dark:text-white mb-2 uppercase">
                                        Aluno: {resposta.aluno_nome || resposta.aluno}
                                    </h3>
                                    <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg text-gray-700 dark:text-gray-300 text-sm mb-2">
                                        {resposta.texto_resposta}
                                    </div>
                                    
                                    {resposta.nota !== null && resposta.nota !== undefined && (
                                        <div className="mt-3">
                                            <div className="text-sm font-bold text-ced-green mb-2">
                                                ✅ Nota final: {resposta.nota}
                                            </div>
                                            {resposta.feedback && (
                                                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-lg text-sm text-gray-700 dark:text-gray-300">
                                                    💬 <strong>Seu Feedback:</strong> <br/>
                                                    {resposta.feedback}
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                                
                                <div className="flex flex-col gap-3 min-w-[200px] w-full md:w-auto">
                                    {resposta.arquivo_anexo ? (
                                        <a 
                                            href={resposta.arquivo_anexo.startsWith('http') ? resposta.arquivo_anexo : `http://localhost:8000${resposta.arquivo_anexo}`} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="text-center py-2 px-4 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-semibold rounded-lg shadow-sm transition-colors"
                                        >
                                            📥 Ver Anexo
                                        </a>
                                    ) : (
                                        <span className="text-center py-2 px-4 bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 rounded-lg">
                                            Sem Anexo
                                        </span>
                                    )}
                                    
                                    {resposta.nota === null || resposta.nota === undefined ? (
                                        <div className="flex flex-col gap-2">
                                            <textarea
                                                placeholder="Feedback (opcional)"
                                                value={feedbacks[resposta.id] || ''}
                                                onChange={(e) => setFeedbacks({ ...feedbacks, [resposta.id]: e.target.value })}
                                                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg outline-none focus:border-ced-blue dark:bg-gray-800 dark:text-white resize-none h-20 text-sm"
                                            />
                                            <div className="flex gap-2">
                                                <input 
                                                    type="number" 
                                                    step="0.1"
                                                    min="0" max="10"
                                                    placeholder="Nota (0-10)"
                                                    value={notasDigitadas[resposta.id] || ''}
                                                    onChange={(e) => setNotasDigitadas({ ...notasDigitadas, [resposta.id]: e.target.value })}
                                                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg outline-none focus:border-ced-blue dark:bg-gray-800 dark:text-white"
                                                />
                                                <button 
                                                    onClick={() => handleDarNota(resposta.id)}
                                                    className="bg-ced-blue hover:bg-blue-800 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                                                >
                                                    Salvar
                                                </button>
                                            </div>
                                        </div>
                                    ) : null}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
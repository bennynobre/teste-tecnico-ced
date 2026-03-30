import { useState, useEffect } from 'react';
import type { FormEvent, ChangeEvent } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import api from '../api/axios';
import { ThemeToggle } from '../components/ThemeToggle';

export function ResponderAtividade() {
    const { id } = useParams(); 
    const navigate = useNavigate();
    
    const [searchParams] = useSearchParams();
    const isEdit = searchParams.get('edit') === 'true';
    const respostaId = searchParams.get('respostaId');
    
    const [texto, setTexto] = useState('');
    const [arquivo, setArquivo] = useState<File | null>(null);

    useEffect(() => {
        if (isEdit && respostaId) {
            api.get('/me/respostas')
               .then(response => {
                   const respostaAntiga = response.data.find((r: any) => r.id === Number(respostaId));
                   if (respostaAntiga) {
                       setTexto(respostaAntiga.texto_resposta);
                   }
               })
               .catch(err => console.error("Erro ao carregar resposta antiga", err));
        }
    }, [isEdit, respostaId]);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        const formData = new FormData();
        formData.append('atividade', id as string);
        formData.append('texto_resposta', texto);
        
        if (arquivo) {
            formData.append('arquivo_anexo', arquivo);
        }

        try {
            if (isEdit && respostaId) {
                await api.patch(`/respostas/${respostaId}/`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                alert('Resposta atualizada com sucesso!');
            } else {
                await api.post('/respostas', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                alert('Resposta enviada com sucesso!');
            }
            
            navigate('/dashboard'); 
        } catch (error) {
            console.error(error);
            alert('Erro ao enviar a resposta. Tente novamente.');
        }
    };

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setArquivo(e.target.files[0]);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-ced-light dark:bg-ced-dark transition-colors duration-300 px-4 py-8">
            <div className="absolute top-4 right-4">
                <ThemeToggle />
            </div>

            <div className="max-w-lg w-full mx-auto bg-white dark:bg-ced-darker rounded-xl shadow-lg p-8 mt-10">
                <h2 className="text-2xl font-bold text-ced-blue dark:text-white mb-6 text-center">
                    {isEdit ? 'Editar Resposta' : 'Enviar Resposta'}
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Sua Resposta
                        </label>
                        <textarea 
                            value={texto} 
                            onChange={e => setTexto(e.target.value)} 
                            required 
                            rows={6}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-ced-blue outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors resize-none"
                            placeholder="Digite sua resposta aqui..."
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            {isEdit ? 'Anexar Novo Arquivo (Substitui o antigo)' : 'Anexar Arquivo (Opcional)'}
                        </label>
                        <input 
                            type="file" 
                            onChange={handleFileChange} 
                            className="w-full text-sm text-gray-500 dark:text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-ced-blue file:text-white hover:file:bg-blue-800 transition-colors cursor-pointer"
                        />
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
                            className="flex-1 py-3 bg-ced-blue hover:bg-blue-800 text-white font-bold rounded-lg shadow-md transition-colors"
                        >
                            {isEdit ? 'Salvar Alteração' : 'Enviar Atividade'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
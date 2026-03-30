import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './routes/ProtectedRoute';

import { Login } from './pages/Login';
import { Registro } from './pages/Registro';
import { Dashboard } from './pages/Dashboard';
import { CriarAtividade } from './pages/CriarAtividade'; 
import { ResponderAtividade } from './pages/ResponderAtividade';
import { VerRespostas } from './pages/VerRespostas';

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Navigate to="/login" />} />
                    
                    <Route path="/login" element={<Login />} />
                    <Route path="/registro" element={<Registro />} />
                    
                    <Route 
                        path="/dashboard" 
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        } 
                    />
                    
                    <Route 
                        path="/criar-atividade" 
                        element={
                            <ProtectedRoute>
                                <CriarAtividade />
                            </ProtectedRoute>
                        } 
                    />


                    <Route 
                        path="/responder/:id" 
                        element={
                            <ProtectedRoute>
                                <ResponderAtividade />
                            </ProtectedRoute>
                        } 
                    />

                    <Route 
                        path="/respostas/:id" 
                        element={
                            <ProtectedRoute>
                                <VerRespostas />
                            </ProtectedRoute>
                        } 
                    />

                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
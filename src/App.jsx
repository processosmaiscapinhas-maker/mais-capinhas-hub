import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import DashboardVendedor from './pages/DashboardVendedor';
import DashboardGerencial from './pages/DashboardGerencial';
import Treinamentos from './pages/Treinamentos';
import Solicitacoes from './pages/Solicitacoes';
import Campanha from './pages/Campanha';
import Usuarios from './pages/Usuarios';
import Configuracoes from './pages/Configuracoes';
import './App.css';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Layout>{children}</Layout>;
};

const DashboardRouter = () => {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  if (user.role === 'vendedor') {
    return <Navigate to="/dashboard" replace />;
  }

  return <Navigate to="/dashboard-gerencial" replace />;
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <DataProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<DashboardRouter />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardVendedor />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard-gerencial"
              element={
                <ProtectedRoute>
                  <DashboardGerencial />
                </ProtectedRoute>
              }
            />
            <Route
              path="/treinamentos"
              element={
                <ProtectedRoute>
                  <Treinamentos />
                </ProtectedRoute>
              }
            />
            <Route
              path="/solicitacoes"
              element={
                <ProtectedRoute>
                  <Solicitacoes />
                </ProtectedRoute>
              }
            />
            <Route
              path="/campanha/:id"
              element={
                <ProtectedRoute>
                  <Campanha />
                </ProtectedRoute>
              }
            />
            <Route
              path="/usuarios"
              element={
                <ProtectedRoute>
                  <Usuarios />
                </ProtectedRoute>
              }
            />
            <Route
              path="/configuracoes"
              element={
                <ProtectedRoute>
                  <Configuracoes />
                </ProtectedRoute>
              }
            />
          </Routes>
        </DataProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;


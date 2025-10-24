import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from './ui/button';
import { cn } from '../lib/utils';
import logo from '../assets/logo.png';
import {
  LayoutDashboard,
  BookOpen,
  MessageSquare,
  Megaphone,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [];

  if (user.role === 'vendedor') {
    menuItems.push(
      { title: 'Meu Dashboard', href: '/dashboard', icon: LayoutDashboard },
      { title: 'Treinamentos', href: '/treinamentos', icon: BookOpen },
      { title: 'Solicitações', href: '/solicitacoes?tipo=vendedor', icon: MessageSquare },
    );
  } else {
    menuItems.push(
      { title: 'Dashboard Gerencial', href: '/dashboard-gerencial', icon: LayoutDashboard },
      { title: 'Gerenciar Usuários', href: '/usuarios', icon: Users },
      { title: 'Treinamentos', href: '/treinamentos', icon: BookOpen },
      { title: 'Solicitações', href: '/solicitacoes?tipo=gerencial', icon: MessageSquare },
      { title: 'Configurações', href: '/configuracoes', icon: Settings },
    );
  }

  const isActive = (href) => {
    const path = location.pathname + location.search;
    return path === href || location.pathname === href;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      {/* Mobile Header */}
      <div className="lg:hidden sticky top-0 z-50 bg-card/80 backdrop-blur-sm border-b">
        <div className="flex items-center justify-between p-4">
          <img src={logo} alt="Mais Capinhas" className="h-10 object-contain" />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={cn(
            'fixed inset-y-0 left-0 z-40 w-72 bg-card border-r transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static',
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          )}
        >
          <div className="flex flex-col h-full">
            {/* Logo */}
            <div className="hidden lg:flex items-center justify-center p-6 border-b">
              <img src={logo} alt="Mais Capinhas" className="h-14 object-contain" />
            </div>

            {/* User Info */}
            <div className="p-6 border-b bg-gradient-to-r from-primary/10 to-secondary/10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg">
                  {user.nome.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold truncate">{user.nome}</p>
                  <p className="text-xs text-muted-foreground truncate">{user.loja}</p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto p-4 space-y-2">
              {menuItems.map((item) => (
                <Button
                  key={item.href}
                  variant={isActive(item.href) ? 'default' : 'ghost'}
                  className={cn(
                    'w-full justify-start gap-3 h-11',
                    isActive(item.href) && 'bg-gradient-to-r from-primary to-primary/80'
                  )}
                  onClick={() => {
                    navigate(item.href);
                    setSidebarOpen(false);
                  }}
                >
                  <item.icon className="h-5 w-5" />
                  {item.title}
                </Button>
              ))}
            </nav>

            {/* Logout */}
            <div className="p-4 border-t">
              <Button
                variant="outline"
                className="w-full justify-start gap-3 h-11"
                onClick={handleLogout}
              >
                <LogOut className="h-5 w-5" />
                Sair
              </Button>
            </div>
          </div>
        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 overflow-x-hidden">
          <div className="container mx-auto p-6 lg:p-8 max-w-7xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;


import { ReactNode, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router';
import { getUser } from '../../utils/storage';
import { Home, FileText, History, User, Bell } from 'lucide-react';
import logo from '../../../assets/icon.png';
import { SettingsDialog } from '../settings/SettingsDialog';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const checkUser = async () => {
      const user = await getUser();
      if (!user) {
        navigate('/login');
      }
    };
    checkUser();
  }, [navigate]);

  const navItems = [
    { path: '/dashboard', icon: Home, label: 'Accueil' },
    { path: '/bills', icon: FileText, label: 'Factures' },
    { path: '/payments', icon: History, label: 'Historique' },
    { path: '/profile', icon: User, label: 'Profil' }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pb-20 transition-colors">
      {/* Top Bar */}
      <header className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700 sticky top-0 z-10 transition-colors">
        <div className="px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={logo} alt="PaySmart" className="w-8 h-8 object-contain" />
            <h1 className="text-xl font-bold text-indigo-600">paysmart</h1>
          </div>
          <div className="flex items-center gap-2">
            <SettingsDialog />
            <button className="relative p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-full transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-4">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-700 transition-colors">
        <div className="flex items-center justify-around px-4 py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center py-2 px-4 rounded-lg transition-colors ${
                  isActive
                    ? 'text-indigo-600'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                <Icon className={`w-6 h-6 ${isActive ? 'fill-indigo-600' : ''}`} />
                <span className="text-xs mt-1">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
import { useState, useEffect, useRef } from 'react';
import { Search, LogOut, Bell, Home } from 'lucide-react';
import NotificationPopup from '../NotificationPopup/NotificationPopup';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext/AuthContext';


interface HeaderProps {
  isCollapsed: boolean;
}

export default function Header({ isCollapsed }: HeaderProps) {
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const bellRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const notifications = [
    'Aluno RENAN PRATEZE FERREIRA entrou no Risco Alto.',
    'Aluno JOÃO PAULO DA SILVA COSTA entrou no Risco Alto.'
  ];
  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (bellRef.current && !bellRef.current.contains(event.target as Node)) {
        setIsNotificationOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className={`
      flex justify-between items-center
      px-6 py-4 fixed top-0 left-0 right-0 z-50 transition-all duration-300
      ${isCollapsed ? 'pl-[120px]' : 'pl-80'}
      transition-[padding-left]
    `}>
      
      {/* Breadcrumb */}
      <div className="flex items-center text-sm text-gray-400 space-x-1">
        <Home size={16} className="cursor-pointer hover:text-white" />
        <span>/</span>
        <span className="cursor-pointer hover:text-white">Dashboards</span>
        <span>/</span>
        <span className="text-white font-medium">Default</span>
      </div>

      {/* Search + Icons */}
      <div className="flex items-center gap-6 pr-6">
        <div className="flex items-center bg-[#101324] rounded-full px-4 py-1 w-[220px]">
          <Search className="w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Type here..."
            className="ml-3 bg-transparent text-gray-300 outline-none placeholder-gray-400 text-sm w-full"
          />
        </div>

        {/* Ícones */}
        <div className="flex items-center gap-6 text-white relative" ref={bellRef}>
          <Bell
            className="w-5 h-5 cursor-pointer"
            onClick={() => setIsNotificationOpen((prev) => !prev)}
          />

          <LogOut 
            className="w-5 h-5 cursor-pointer"
            size={20} 
            onClick={handleLogout}
          />

          {/* Popup com múltiplas notificações */}
          <NotificationPopup
            isOpen={isNotificationOpen}
            onClose={() => setIsNotificationOpen(false)}
            notifications={notifications}
          />
        </div>
      </div>
    </div>
  );
}

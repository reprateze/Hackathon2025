import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, LogOut, ChevronLeft, ChevronRight } from 'lucide-react';
import Logo from '../../../public/image/logo.png';
import { useAuth } from '../AuthContext/AuthContext';

interface MenuLateralProps {
  isCollapsed: boolean;
  toggleCollapse: () => void;
  onLogout?: () => void;
}

const MenuLateral: React.FC<MenuLateralProps> = ({ isCollapsed, toggleCollapse }) => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };


  return (
    <aside
      className={`bg-[#0f172a] p-6 text-white shadow-xl transition-all duration-300 ease-in-out flex flex-col shrink-0
        ${isCollapsed ? 'w-[88px]' : 'w-64'} sticky top-0 h-screen`}
    >

      {/* Header com botão de toggle */}
      <div className="flex justify-center items-center mb-6 relative">
        <img
          src={Logo}
          alt="Logo"
          className={`transition-all duration-300 ${isCollapsed ? 'w-7' : 'w-7'} ${isCollapsed ? '' : 'mr-2'}`}
        />

        <h2
          className={`text-2xl font-bold transition-all duration-300 ease-in-out origin-left
            ${isCollapsed ? 'opacity-0 scale-95 w-0' : 'opacity-100 scale-100 w-auto'}`}
        >
          MindTrace
        </h2>

        <button
          onClick={toggleCollapse}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-700/50 hover:bg-blue-700 cursor-pointer
            absolute -right-10 top-1/2 -translate-y-1/2"
          aria-label={isCollapsed ? 'Expandir Menu' : 'Recolher Menu'}
          style={{ pointerEvents: 'auto' }}
        >
          <span className="w-full h-full flex items-center justify-center">
            {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </span>
        </button>
      </div>

      {/* Navegação */}
      <nav className={`flex-1 space-y-2 flex flex-col ${isCollapsed ? 'items-center' : 'items-start'}`}>
        <MenuItem
          icon={<Home size={20} />}
          label="Dashboards"
          isCollapsed={isCollapsed}
          onClick={() => handleNavigation('/app')}
        />
      </nav>

      {/* Botão de sair */}
      <div className="mt-auto pt-6 border-t border-gray-700">
        <MenuItem
          icon={<LogOut size={20} />}
          label="Sair"
          isCollapsed={isCollapsed}
          onClick={handleLogout}
          hoverColor="hover:bg-red-600"
        />
      </div>
    </aside>
  );
};

interface MenuItemProps {
  icon: React.ReactNode;
  label: string;
  isCollapsed: boolean;
  onClick: () => void;
  hoverColor?: string;
}

const MenuItem: React.FC<MenuItemProps> = ({ icon, label, isCollapsed, onClick, hoverColor = 'hover:bg-blue-600' }) => {
  return (
    <button
      onClick={onClick}
      className={`
        group ${isCollapsed ? 'w-12 h-12' : 'w-full px-4'} py-2 rounded-lg text-left ${hoverColor} transition-colors relative
        flex ${isCollapsed ? 'justify-center' : 'justify-start'} items-center
      `}
    >
      {/* Ícone */}
      <div className="flex justify-center items-center">
        {icon}
      </div>

      {/* Label */}
      <span
        className={`
          transition-all duration-300 ease-in-out overflow-hidden whitespace-nowrap
          ${isCollapsed ? 'opacity-0 w-0 ml-0' : 'opacity-100 w-auto ml-3'}
        `}
      >
        {label}
      </span>

      {/* Tooltip */}
      {isCollapsed && (
        <span
          className="absolute left-full ml-2 bg-gray-700 text-white text-xs rounded py-1 px-2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-10"
          style={{ top: '50%', transform: 'translateY(-50%)' }}
        >
          {label}
        </span>
      )}
    </button>
  );
};

export default MenuLateral;

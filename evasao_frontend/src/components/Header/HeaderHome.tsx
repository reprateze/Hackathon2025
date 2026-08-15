import { useNavigate } from 'react-router-dom';
import Logo from '../../../public/image/logo.png'

export default function HeaderHome() {
  const navigate = useNavigate();

  return (
    <header className="w-full grid grid-cols-3 items-center px-6 md:px-10 py-4 bg-[#101324] shadow-md fixed top-0 left-0 z-50">
      {/* Lado Esquerdo */}
      <h1
        className="text-2xl font-bold text-white cursor-pointer flex items-center gap-2"
        onClick={() => navigate('/')}
      >
        <img src={Logo} alt="Logo MindTrace" className="w-10 h-10 object-contain" />
        MindTrace
      </h1>

      {/* Menu Centralizado */}
      <nav className="flex justify-center gap-10">
        <button
          onClick={() => navigate('/sobre')}
          className="text-white hover:text-blue-400 transition font-medium"
        >
          Sobre Nós
        </button>
        <button
          onClick={() => navigate('/contato')}
          className="text-white hover:text-blue-400 transition font-medium"
        >
          Fale Conosco
        </button>
      </nav>

      {/* Lado Direito */}
      <div className="flex justify-end">
        <button
          onClick={() => navigate('/app')}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-full text-white font-semibold transition"
        >
          Acessar
        </button>
      </div>
    </header>
  );
}

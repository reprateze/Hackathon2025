import { useNavigate } from 'react-router-dom';
import HeaderHome from '../../components/Header/HeaderHome'; // ajuste o caminho se necessário
import Image1 from '../../../public/image/ImagemHome1.png'
// import Image2 from '../../../public/image/ImagemHome2.png'

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#1b1e35] via-[#1f1f46] to-[#16192a] text-white">

      {/* Chamando o HeaderHome */}
      <HeaderHome />

      {/* Conteúdo com margem superior para o menu */}
      <div className="flex-1 flex flex-col items-center justify-start px-4 md:px-10 py-10 mt-20">
        {/* Banner */}
        <div className="max-w-6xl w-full bg-[#101324] rounded-lg p-10 flex flex-col md:flex-row items-center justify-between shadow-lg mb-12">
          <div className="mb-6 md:mb-0 md:w-1/2">
            <h1 className="text-4xl font-bold mb-4 text-white">Bem-vindo ao Sistema de Monitoramento de Evasão EAD</h1>
            <p className="text-gray-300 text-lg">
              Nossa aplicação foi criada para ajudar a instituição a monitorar o risco de evasão dos alunos de forma rápida e visual. Acompanhe indicadores, gráficos e análises inteligentes de forma simples e intuitiva.
            </p>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <img src={Image1} alt="Imagem1" className="w-[800px] h-[300px] object-contain" />
          </div>
        </div>

        {/* Seção de Funcionalidades */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-4 text-white">Principais Funcionalidades</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Acompanhe todos os indicadores essenciais para evitar evasões.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full mb-12">
          {/* Card 1 */}
          <div className="bg-[#1b1e35] p-6 rounded-lg shadow-lg hover:scale-105 transition">
            <h3 className="text-xl font-bold mb-2 text-white">Análise de Risco</h3>
            <p className="text-gray-400">
              Identifique rapidamente os alunos em risco alto, médio e baixo.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#1b1e35] p-6 rounded-lg shadow-lg hover:scale-105 transition">
            <h3 className="text-xl font-bold mb-2 text-white">Monitoramento de Acessos</h3>
            <p className="text-gray-400">
              Visualize os acessos dos alunos em tempo real e receba alertas inteligentes.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-[#1b1e35] p-6 rounded-lg shadow-lg hover:scale-105 transition">
            <h3 className="text-xl font-bold mb-2 text-white">Dashboard Dinâmico</h3>
            <p className="text-gray-400">
              Veja gráficos e estatísticas de forma clara para rápida tomada de decisão.
            </p>
          </div>
        </div>

        {/* Chamada Final */}
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4 text-white">Pronto para começar?</h2>
          <button
            onClick={() => navigate('/app')}
            className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-full text-white font-semibold transition"
          >
            Acessar Agora
          </button>
        </div>
      </div>
    </div>
  );
}

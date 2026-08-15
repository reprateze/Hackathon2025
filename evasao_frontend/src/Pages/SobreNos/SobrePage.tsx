import HeaderHome from '../../components/Header/HeaderHome';

export default function SobrePage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#1b1e35] via-[#1f1f46] to-[#16192a] text-white">

      {/* Header */}
      <HeaderHome />

      {/* Conteúdo */}
      <div className="flex-1 flex flex-col items-center justify-start px-4 md:px-10 py-10 mt-20">
        <div className="max-w-4xl w-full bg-[#101324] rounded-lg p-10 shadow-lg">

          <h1 className="text-4xl font-bold mb-6 text-center">Sobre a MindTrace</h1>

          <p className="text-gray-300 text-lg mb-6 text-center">
            A <span className="text-blue-400 font-semibold">MindTrace</span> é uma empresa brasileira referência no desenvolvimento de soluções tecnológicas para o setor educacional.
          </p>

          <p className="text-gray-300 text-lg mb-6 text-center">
            Nosso foco é impulsionar o aprendizado por meio da inovação, criando ferramentas inteligentes que transformam a forma como escolas, universidades e plataformas educacionais se conectam com seus alunos.
          </p>

          <p className="text-gray-300 text-lg mb-6 text-center">
            Fundada com a missão de aproximar instituições de ensino de seus estudantes, a MindTrace nasceu da paixão por educação e da crença de que a tecnologia pode transformar o aprendizado de forma positiva, acessível e eficiente.
          </p>

          <p className="text-gray-300 text-lg mb-6 text-center">
            Somos uma empresa inovadora que utiliza <span className="text-white font-semibold">Inteligência Artificial</span> como ferramenta estratégica para criar produtos modernos e eficazes que apoiam o crescimento e o sucesso educacional.
          </p>

          <p className="text-gray-300 text-lg mb-6 text-center">
            Nossas soluções foram desenvolvidas para simplificar a gestão, melhorar a experiência dos alunos e ajudar educadores a tomarem decisões mais rápidas e assertivas.
          </p>

          <h2 className="text-2xl font-bold mb-4 text-center mt-10">Nossa Missão</h2>
          <p className="text-gray-300 text-lg mb-6 text-center">
            Conectar tecnologia e educação para criar soluções inovadoras que impactem positivamente a vida de alunos e instituições.
          </p>

          <h2 className="text-2xl font-bold mb-4 text-center">Nossa Visão</h2>
          <p className="text-gray-300 text-lg mb-6 text-center">
            Ser referência nacional no desenvolvimento de soluções educacionais inteligentes, contribuindo para um futuro com mais acesso e qualidade na educação.
          </p>

          <h2 className="text-2xl font-bold mb-4 text-center">Nossos Valores</h2>
          <ul className="list-disc list-inside text-gray-300 text-lg mb-6 space-y-2">
            <li>Inovação e tecnologia a serviço da educação</li>
            <li>Compromisso com o desenvolvimento dos alunos</li>
            <li>Ética, transparência e responsabilidade social</li>
            <li>Qualidade e excelência em tudo que fazemos</li>
            <li>Respeito e valorização das pessoas</li>
          </ul>

          <p className="text-gray-400 text-center mt-6">
            <span className="text-white font-semibold">MindTrace</span> — Junte-se a nós e transforme o futuro da educação.
          </p>

        </div>
      </div>
    </div>
  );
}

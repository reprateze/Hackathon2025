import HeaderHome from '../../components/Header/HeaderHome';

export default function ContatoPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#1b1e35] via-[#1f1f46] to-[#16192a] text-white">

      {/* Header */}
      <HeaderHome />

      {/* Conteúdo */}
      <div className="flex-1 flex flex-col items-center justify-start px-4 md:px-10 py-10 mt-20">
        <div className="max-w-4xl w-full bg-[#101324] rounded-lg p-10 shadow-lg">

          <h1 className="text-4xl font-bold mb-6 text-center">Fale Conosco</h1>

          <p className="text-gray-300 text-lg mb-8 text-center">
            Estamos aqui para ajudar você! Caso tenha dúvidas, sugestões, ou precise de suporte, entre em contato conosco pelos canais abaixo. Nossa equipe terá o maior prazer em atendê-lo e responder o mais breve possível.
          </p>

          <p className="text-gray-300 text-lg mb-8 text-center">
            Você pode entrar em contato para saber mais sobre nossos serviços, enviar feedback ou apenas bater um papo sobre como podemos te ajudar a reduzir a evasão escolar no EAD de forma inteligente.
          </p>

          <div className="space-y-6 text-lg mb-10">
            {/* Email */}
            <div className="flex items-center gap-4">
              <span className="text-blue-400 font-semibold">📧 Email:</span>
              <span>adm@adm.com</span>
            </div>

            {/* Telefone */}
            <div className="flex items-center gap-4">
              <span className="text-blue-400 font-semibold">📞 Telefone:</span>
              <span>+55 (35) 98765-4321</span>
            </div>

            {/* Instagram */}
            <div className="flex items-center gap-4">
              <span className="text-blue-400 font-semibold">📸 Instagram:</span>
              <span>@MindTrace</span>
            </div>
          </div>

          <p className="text-gray-400 text-center">
            Nosso horário de atendimento é de <span className="text-white font-semibold">segunda a sexta-feira, das 08h às 18h</span>. 
            Não hesite em nos chamar, estamos sempre prontos para te ouvir!
          </p>

          <p className="text-gray-400 text-center mt-6">
            <span className="text-white font-semibold">MindTrace</span> — Tecnologia a favor da educação.
          </p>
        </div>
      </div>
    </div>
  );
}

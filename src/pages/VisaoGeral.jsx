// importar img
import img1 from "../assets/img_1.png";
import img2 from "../assets/img_2.png";
import img3 from "../assets/img_3.png";

export default function VisaoGeral() {
  return (
    <section className="page">
      <h2>1. Visão Geral do Sistema</h2>
      <p>
        O <strong>Sistema de Gestão Médica Municipal (SGMM)</strong> é uma plataforma web
        desenvolvida para integrar <strong>Municípios</strong>,{" "}
        <strong>Institutos de Saúde</strong> e <strong>Profissionais da Saúde</strong>,
        permitindo o gerenciamento completo de pacientes, solicitações de procedimentos
        médicos e acompanhamento dos atendimentos.
      </p>
      <p>
        O objetivo principal é organizar, padronizar e agilizar o fluxo de encaminhamento
        de pacientes entre:
      </p>
      <p className="highlight-flow">
        Município → Instituto → Profissional → Instituto → Município
      </p>
      <p>
        Tudo isso com controle de acesso, segurança e rastreabilidade das ações dentro do
        sistema.
      </p>

      {/* adicionar uma imagem do sistema */}
      <h3>Dashboard instituto</h3>
      <div className="image-container">
        <img src={img1} alt="Visão Geral do Sistema" className="responsive-image" />
      </div>
      <h3>Dashboard municipal</h3>
      <div className="image-container"> 
        <img src={img2} alt="Visão Geral do Sistema" className="responsive-image" />
      </div>
      <h3>Dashboard profissional</h3>
      <div className="image-container">
        <img src={img3} alt="Visão Geral do Sistema" className="responsive-image" />
      </div>
    </section>
  );
}

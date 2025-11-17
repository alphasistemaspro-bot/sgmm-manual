export default function Admin() {
  return (
    <section className="page">
      <h2>3. Usuário – Administrador Global</h2>
      <p>
        O <strong>Administrador Global</strong> é responsável por cadastrar e habilitar
        todos os outros usuários do sistema, além de gerenciar configurações gerais.
      </p>

      <h3>3.1 Criar usuários do tipo Município</h3>
      <ul>
        <li>Seleciona um município existente na tela de usuários;</li>
        <li>
          Se o município não existir, deve ser criado previamente na tela{" "}
          <strong>“Municípios”</strong>.
        </li>
      </ul>

      <h3>3.2 Criar usuários do tipo Instituto</h3>
      <ul>
        <li>Preenche as informações básicas do instituto (nome, contato, etc.);</li>
        <li>Seleciona o instituto correspondente que será vinculado ao usuário.</li>
      </ul>

      <h3>3.3 Criar usuários do tipo Profissional</h3>
      <ul>
        <li>Cadastra médicos e demais especialistas que atuarão no sistema;</li>
        <li>Seleciona o <strong>Instituto</strong> ao qual o profissional pertence.</li>
      </ul>

      <h3>3.4 Gerenciar configurações gerais</h3>
      <ul>
        <li>Visualizar estatísticas gerais do sistema;</li>
        <li>Controlar acessos e permissões (conforme o modelo do sistema);</li>
        <li>Acessar logs e auditorias (quando o módulo estiver habilitado).</li>
      </ul>
    </section>
  );
}

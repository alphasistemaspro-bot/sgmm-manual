export default function Municipio() {
  return (
    <section className="page">
      <h2>4. Usuário – Município</h2>
      <p>
        O perfil <strong>Município</strong> representa hospitais municipais, UBS e a
        Secretaria Municipal de Saúde. É responsável por cadastrar os pacientes e
        solicitar os procedimentos médicos.
      </p>

      <h3>4.1 Cadastro de Pacientes</h3>
      <p>O Município pode:</p>
      <ul>
        <li>Cadastrar novos pacientes;</li>
        <li>Editar informações já cadastradas;</li>
        <li>Anexar documentos importantes (RG, CPF, exames, laudos, etc.);</li>
        <li>Visualizar o histórico do paciente dentro do sistema.</li>
      </ul>

      <h3>4.2 Solicitar Procedimentos Médicos</h3>
      <p>Após cadastrar o paciente, o Município pode:</p>
      <ul>
        <li>Criar uma nova solicitação de procedimento médico especializado;</li>
        <li>Definir a prioridade da solicitação, conforme critérios clínicos;</li>
        <li>Anexar exames, laudos e demais documentos de apoio;</li>
        <li>Enviar a solicitação ao Instituto correto para análise.</li>
      </ul>
      <p><strong>Status inicial:</strong> “Aguardando Análise do Instituto”.</p>

      <h3>4.3 Acompanhar as Solicitações</h3>
      <ul>
        <li>Visualizar o status em tempo real de cada solicitação;</li>
        <li>Ver quem está responsável (Instituto e/ou Profissional);</li>
        <li>Acompanhar a linha do tempo da solicitação;</li>
        <li>Ver documentos adicionados ao longo do fluxo;</li>
        <li>Consultar os motivos em caso de devolução ou rejeição.</li>
      </ul>

      <h3>4.4 Receber o Resultado Final</h3>
      <ul>
        <li>Recebe o resultado consolidado da solicitação;</li>
        <li>Pode baixar documentos, laudos e relatórios;</li>
        <li>Registra o resultado no prontuário local do paciente, se necessário.</li>
      </ul>
    </section>
  );
}

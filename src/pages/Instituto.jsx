export default function Instituto() {
  return (
    <section className="page">
      <h2>5. Usuário – Instituto</h2>
      <p>
        O <strong>Instituto</strong> é a unidade responsável por analisar e realizar os
        procedimentos especializados solicitados pelos municípios.
      </p>

      <h3>5.1 Receber Solicitações do Município</h3>
      <p>O Instituto visualiza todas as solicitações enviadas e pode ver:</p>
      <ul>
        <li>Dados completos do paciente;</li>
        <li>Documentos anexados (exames, laudos, etc.);</li>
        <li>Justificativas e laudos de encaminhamento;</li>
        <li>Histórico da solicitação e interações anteriores.</li>
      </ul>

      <h3>5.2 Analisar Solicitação</h3>
      <p>Ao analisar uma solicitação, o Instituto pode:</p>
      <ul>
        <li>✔ Aprovar – documentação adequada e procedimento pertinente;</li>
        <li>✖ Rejeitar – quando há algum problema.</li>
      </ul>
      <p>Motivos comuns de rejeição:</p>
      <ul>
        <li>Documentos incompletos;</li>
        <li>Procedimento incorreto para o caso;</li>
        <li>Informações insuficientes;</li>
        <li>Procedimento não realizado pelo Instituto.</li>
      </ul>
      <p><strong>Status ao rejeitar:</strong> “Devolvido ao Município”.</p>

      <h3>5.3 Encaminhar ao Profissional</h3>
      <ul>
        <li>Escolhe um profissional responsável pelo caso;</li>
        <li>Encaminha a solicitação para esse profissional dentro do sistema;</li>
        <li>Pode definir prioridade (opcional).</li>
      </ul>
      <p><strong>Status:</strong> “Profissional Designado”.</p>

      <h3>5.4 Receber Procedimento Finalizado</h3>
      <ul>
        <li>Recebe o resultado e os documentos enviados pelo profissional;</li>
        <li>Revisa o conteúdo e valida as informações;</li>
        <li>Pode solicitar correções ou complementos, se necessário;</li>
        <li>Envia o resultado final de volta ao Município.</li>
      </ul>
      <p><strong>Status final:</strong> “Finalizado e Retornado ao Município”.</p>
    </section>
  );
}

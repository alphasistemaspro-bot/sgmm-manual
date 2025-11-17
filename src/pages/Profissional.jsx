export default function Profissional() {
  return (
    <section className="page">
      <h2>6. Usuário – Profissional (Médico)</h2>
      <p>
        O <strong>Profissional</strong> (médico ou outro especialista) é responsável por
        realizar o procedimento médico solicitado e registrar os resultados no sistema.
      </p>

      <h3>6.1 Receber Solicitações</h3>
      <p>Ao receber uma solicitação designada, o profissional visualiza:</p>
      <ul>
        <li>Dados completos do paciente;</li>
        <li>Documentos anexados (exames, laudos, relatórios);</li>
        <li>Orientações e encaminhamento do Instituto;</li>
        <li>Histórico do caso no SGMM.</li>
      </ul>

      <h3>6.2 Realizar o Procedimento</h3>
      <ul>
        <li>Executa o atendimento clínico conforme a necessidade;</li>
        <li>Escreve o relatório clínico dentro do sistema;</li>
        <li>Anexa novos exames, imagens ou laudos complementares;</li>
        <li>Registra a data da execução;</li>
        <li>Inclui observações e notas técnicas relevantes.</li>
      </ul>

      <h3>6.3 Finalizar Solicitação</h3>
      <ul>
        <li>Marca a solicitação como concluída;</li>
        <li>Envia o caso de volta para o Instituto com todos os documentos anexados.</li>
      </ul>
      <p><strong>Status após finalização:</strong> “Aguardando Retorno do Instituto”.</p>
    </section>
  );
}

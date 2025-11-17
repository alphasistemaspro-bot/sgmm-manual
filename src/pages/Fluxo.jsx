export default function Fluxo() {
  return (
    <section className="page">
      <h2>7. Fluxo Completo do Sistema</h2>

      <h3>1. Município</h3>
      <ul>
        <li>Cadastra o paciente no sistema;</li>
        <li>Cria a solicitação de procedimento;</li>
        <li>Envia a solicitação ao Instituto.</li>
      </ul>

      <h3>2. Instituto</h3>
      <ul>
        <li>Recebe a solicitação do Município;</li>
        <li>Analisa a documentação e o pedido;</li>
        <li>
          Aprova e envia ao profissional ou rejeita e devolve ao Município com
          justificativa.
        </li>
      </ul>

      <h3>3. Profissional</h3>
      <ul>
        <li>Recebe a solicitação aprovada;</li>
        <li>Realiza o procedimento;</li>
        <li>Registra o resultado e devolve ao Instituto.</li>
      </ul>

      <h3>4. Instituto</h3>
      <ul>
        <li>Valida o resultado enviado pelo profissional;</li>
        <li>Consolida o retorno;</li>
        <li>Envia o resultado final ao Município.</li>
      </ul>

      <h3>5. Município</h3>
      <ul>
        <li>Recebe o resultado final do procedimento;</li>
        <li>Conclui o acompanhamento do caso no sistema.</li>
      </ul>
    </section>
  );
}

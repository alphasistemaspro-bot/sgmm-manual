export default function Videos() {
  return (
    <section className="page">
      <h2>Vídeos Tutoriais – SGMM</h2>
      <p>
        Assista aos tutoriais abaixo para entender, na prática, o fluxo completo do
        sistema de Gestão Médica Municipal.
      </p>

      <div className="video-grid">
        {/* 1 */}
        <div className="video-card">
          <iframe
            className="video-iframe"
            src="https://www.youtube.com/embed/TG8cj_4PDeo"
            title="Município criando paciente e solicitando procedimento"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <div className="video-info">
            <h4>1. Município: Criando paciente e solicitando procedimento</h4>
            <p>
              Passo a passo para o Município cadastrar o paciente e enviar a
              solicitação ao Instituto.
            </p>
          </div>
        </div>

        {/* 2 */}
        <div className="video-card">
          <iframe
            className="video-iframe"
            src="https://www.youtube.com/embed/fKBfLsksqpc"
            title="Instituto recebendo e encaminhando para o profissional"
            allowFullScreen
          />
          <div className="video-info">
            <h4>2. Instituto: Recebendo procedimento, aprovando e encaminhando ao profissional</h4>
            <p>
              Mostra como o Instituto analisa a solicitação, aprova e direciona ao
              profissional responsável.
            </p>
          </div>
        </div>

        {/* 3 */}
        <div className="video-card">
          <iframe
            className="video-iframe"
            src="https://www.youtube.com/embed/cn9iCF9WdGE"
            title="Profissional realizando o procedimento"
            allowFullScreen
          />
          <div className="video-info">
            <h4>3. Profissional: Recebendo a solicitação e realizando o procedimento</h4>
            <p>
              Demonstra como o profissional acessa os dados do paciente, realiza o
              atendimento e registra o resultado.
            </p>
          </div>
        </div>

        {/* 4 */}
        <div className="video-card">
          <iframe
            className="video-iframe"
            src="https://www.youtube.com/embed/ld9veK85bx8"
            title="Instituto consolidando o retorno"
            allowFullScreen
          />
          <div className="video-info">
            <h4>4. Instituto: Recebendo o procedimento realizado e consolidando o retorno</h4>
            <p>
              Mostra como o Instituto revisa o resultado do profissional e devolve o
              retorno final ao Município.
            </p>
          </div>
        </div>

        {/* 5 */}
        <div className="video-card">
          <iframe
            className="video-iframe"
            src="https://www.youtube.com/embed/nycndGtmsU8"
            title="Município verificando o procedimento finalizado"
            allowFullScreen
          />
          <div className="video-info">
            <h4>5. Município: Verificando o procedimento concluído</h4>
            <p>
              Demonstra como o Município visualiza o resultado final e conclui o
              acompanhamento do caso.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

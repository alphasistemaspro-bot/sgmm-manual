export default function Videos() {
  return (
    <section className="page">
      <h2>Vídeos Tutoriais – SGMM</h2>
      <p>
        Assista aos tutoriais abaixo para entender, na prática, o fluxo completo do
        sistema de Gestão Médica Municipal.
      </p>

      <div className="video-grid">

        {/* vídeo 1 */}
        <div className="video-card">
          <iframe
            className="video-iframe"
            src="https://drive.google.com/file/d/18g_ZyFL_nX4Dd0g06QX3SwRnmA7tO0kj/preview"
            title="Vídeo 1 – Município criando paciente e solicitando procedimento"
            allow="autoplay; clipboard-write; encrypted-media"
            allowFullScreen
          />
          <div className="video-info">
            <h4>1. Município: Criando paciente e solicitando procedimento</h4>
            <p>Passo a passo para o Município cadastrar o paciente e enviar a solicitação.</p>
          </div>
        </div>

        {/* vídeo 2 */}
        <div className="video-card">
          <iframe
            className="video-iframe"
            src="https://drive.google.com/file/d/1FSuvKGEDV_0eipAPsexYyhendDjQ6acD/preview"
            title="Vídeo 2 – Instituto recebendo procedimento e encaminhando"
            allow="autoplay; clipboard-write; encrypted-media"
            allowFullScreen
          />
          <div className="video-info">
            <h4>2. Instituto: Recebendo procedimento, aprovando e encaminhando ao profissional</h4>
            <p>Mostra como o Instituto analisa a solicitação e envia para o profissional.</p>
          </div>
        </div>

        {/* vídeo 3 */}
        <div className="video-card">
          <iframe
            className="video-iframe"
            src="https://drive.google.com/file/d/1VtV0cK_vn8leCJ3k7wODJWrfTBR8T4-Q/preview"
            title="Vídeo 3 – Profissional realizando o procedimento"
            allow="autoplay; clipboard-write; encrypted-media"
            allowFullScreen
          />
          <div className="video-info">
            <h4>3. Profissional: Recebendo a solicitação e realizando o procedimento</h4>
            <p>Demonstra como o profissional acessa os dados e registra o atendimento.</p>
          </div>
        </div>

        {/* vídeo 4 */}
        <div className="video-card">
          <iframe
            className="video-iframe"
            src="https://drive.google.com/file/d/1dIjP8g5jSGYDXMAKprtgyhZQ3yS02DLp/preview"
            title="Vídeo 4 – Instituto consolidando o retorno"
            allow="autoplay; clipboard-write; encrypted-media"
            allowFullScreen
          />
          <div className="video-info">
            <h4>4. Instituto: Recebendo o procedimento realizado e consolidando o retorno</h4>
            <p>Mostra como o Instituto revisa o resultado e envia de volta ao Município.</p>
          </div>
        </div>

        {/* vídeo 5 */}
        <div className="video-card">
          <iframe
            className="video-iframe"
            src="https://drive.google.com/file/d/1UqWHzml8zABIISWZDS7gt32wE_WXmBpG/preview"
            title="Vídeo 5 – Município verificando o procedimento finalizado"
            allow="autoplay; clipboard-write; encrypted-media"
            allowFullScreen
          />
          <div className="video-info">
            <h4>5. Município: Verificando o procedimento concluído</h4>
            <p>Demonstra como o Município visualiza o resultado final e analisa o caso.</p>
          </div>
        </div>

      </div>
    </section>
  );
}

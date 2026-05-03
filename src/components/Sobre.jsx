import "./Sobre.css";

function Sobre() {
  return (
    <section className="sobre" id="sobre">
      <div className="sobre-inner">
        <div className="sobre-visual">
          <div className="sobre-emoji">🎮</div>
          <div className="sobre-blob"></div>
        </div>
        <div className="sobre-content">
          <p className="sobre-tag">💡 Quem Somos</p>
          <h2 className="sobre-titulo">Sobre a GameZone</h2>
          <p className="sobre-texto">
            A <strong>GameZone</strong> nasceu da paixão de gamers para gamers.
            Fundada em abril de 2026, somos uma loja virtual especializada em jogos
            digitais para todas as plataformas — PC, PlayStation, Xbox e Nintendo.
          </p>
          <p className="sobre-texto">
            Nossa missão é conectar jogadores aos seus títulos favoritos com o
            melhor preço, entrega imediata e suporte dedicado. Aqui você encontra
            desde os grandes lançamentos até os clássicos que marcaram gerações.
          </p>
          <div className="sobre-features">
            <div className="feature">
              <span className="feature-icon">⚡</span>
              <span className="feature-text">Entrega Digital Imediata</span>
            </div>
            <div className="feature">
              <span className="feature-icon">🔒</span>
              <span className="feature-text">Compra 102% Segura</span>
            </div>
            <div className="feature">
              <span className="feature-icon">🎧</span>
              <span className="feature-text">Suporte Técnico</span>
            </div>
            <div className="feature">
              <span className="feature-icon">💸</span>
              <span className="feature-text">Preços de fábrica</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Sobre;
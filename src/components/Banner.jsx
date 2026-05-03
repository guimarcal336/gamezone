import "./Banner.css";

function Banner() {
  return (
    <section className="banner" id="inicio">
      <div className="banner-bg">
        <div className="banner-grid"></div>
        <div className="banner-glow"></div>
      </div>
      <div className="banner-content">
        <p className="banner-tag">⚡ Novidades toda semana</p>
        <h2 className="banner-title">
          O Universo dos<br />
          <span className="banner-highlight">Melhores Games</span>
        </h2>
        <p className="banner-subtitle">
          Encontre os jogos mais épicos com os melhores preços do Brasil.
          Sua próxima aventura começa aqui!
        </p>
        <div className="banner-btns">
          <a href="#produtos" className="btn-primary">Ver Produtos 🎮</a>
          <a href="#sobre" className="btn-secondary">Saiba Mais</a>
        </div>
        <div className="banner-stats">
          <div className="stat">
            <span className="stat-num">500+</span>
            <span className="stat-label">Jogos</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-num">50k+</span>
            <span className="stat-label">Clientes</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-num">4.9★</span>
            <span className="stat-label">Avaliação</span>
          </div>
        </div>
      </div>
      <div className="banner-visual">
        <div className="controller-wrap">
          <div className="controller-emoji">🕹️</div>
          <div className="ring ring1"></div>
          <div className="ring ring2"></div>
          <div className="ring ring3"></div>
        </div>
      </div>
    </section>
  );
}

export default Banner;
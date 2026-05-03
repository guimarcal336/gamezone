import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="contato">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">
            <span>🎮</span>
            <span className="footer-logo-text">GameZone</span>
          </div>
          <p className="footer-desc">
            Sua loja de games favorita.
            Jogos incríveis, preços imbatíveis.
          </p>
        </div>

        <div className="footer-links">
          <h4 className="footer-title">Navegação</h4>
          <a href="#inicio" className="footer-link">🏠 Início</a>
          <a href="#produtos" className="footer-link">🎮 Produtos</a>
          <a href="#sobre" className="footer-link">💡 Sobre</a>
          <a href="#contato" className="footer-link">📬 Contato</a>
        </div>

        <div className="footer-contato">
          <h4 className="footer-title">Contato</h4>
          <p className="footer-info"> guimarcal336@gmail.com</p>
          <p className="footer-info">📞 (11) 9123-4567</p>
          <p className="footer-info">📍 Cotia, SP</p>
          <p className="footer-info"></p>
        </div>

        <div className="footer-social">
          <h4 className="footer-title">Redes Sociais</h4>
          <div className="social-icons">
            <a href="#" className="social-btn" title="Instagram">📸</a>
            <a href="#" className="social-btn" title="Twitter">🐓</a>
            <a href="#" className="social-btn" title="YouTube">▶️</a>
            <a href="#" className="social-btn" title="Discord">💬</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 GameZone — Desenvolvido por <strong>Guilherme Marçal</strong> | Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;
import "./Header.css";

function Header({ totalCarrinho }) {
  return (
    <header className="header">
      <div className="header-logo">
        <span className="logo-icon">🎮</span>
        <h1 className="logo-text">GameZone</h1>
      </div>

      <nav className="header-nav">
        <a href="#inicio" className="nav-link">Início</a>
        <a href="#produtos" className="nav-link">Produtos</a>
        <a href="#contato" className="nav-link">Contato</a>
      </nav>

      <div className="header-carrinho">
        🛒 <span className="carrinho-count">{totalCarrinho}</span>
      </div>
    </header>
  );
}

export default Header;
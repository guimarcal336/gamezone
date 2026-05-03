import "./CardProduto.css";

function CardProduto({ produto, adicionarAoCarrinho }) {
  return (
    <div className="card">
      <div className="card-badge">{produto.badge}</div>
      <div className="card-img-wrap">
        <div className="card-emoji">{produto.imagem}</div>
        <div className="card-glow"></div>
      </div>
      <div className="card-body">
        <span className="card-categoria">{produto.categoria}</span>
        <h3 className="card-nome">{produto.nome}</h3>
        <p className="card-desc">{produto.descricao}</p>
        <div className="card-footer">
          <div className="card-preco">
            <span className="preco-label">Por apenas</span>
            <span className="preco-valor">R$ {produto.preco}</span>
          </div>
          <button
            className="card-btn"
            onClick={() => adicionarAoCarrinho(produto)}
          >
            Comprar 🛒
          </button>
        </div>
      </div>
    </div>
  );
}

export default CardProduto;
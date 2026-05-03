import "./Carrinho.css";

function Carrinho({ itens, fechar }) {
  const total = itens.reduce((acc, item) => {
    const preco = parseFloat(
      item.preco.replace(".", "").replace(",", ".")
    );
    return acc + preco;
  }, 0);

  return (
    <>
      <div className="carrinho-overlay" onClick={fechar}></div>
      <div className="carrinho-painel">
        <div className="carrinho-header">
          <h2 className="carrinho-titulo">🛒 Meu Carrinho</h2>
          <button className="carrinho-fechar" onClick={fechar}>✕</button>
        </div>

        {itens.length === 0 ? (
          <div className="carrinho-vazio">
            <span className="vazio-emoji">🎮</span>
            <p>Seu carrinho está vazio!</p>
            <span>Adicione jogos para continuar</span>
          </div>
        ) : (
          <>
            <div className="carrinho-itens">
              {itens.map((item, index) => (
                <div className="carrinho-item" key={index}>
                  <div className="item-emoji">{item.imagem}</div>
                  <div className="item-info">
                    <p className="item-nome">{item.nome}</p>
                    <span className="item-cat">{item.categoria}</span>
                  </div>
                  <span className="item-preco">R$ {item.preco}</span>
                </div>
              ))}
            </div>

            <div className="carrinho-footer">
              <div className="carrinho-total">
                <span>Total</span>
                <strong>R$ {total.toFixed(2).replace(".", ",")}</strong>
              </div>
              <button className="btn-finalizar">
                Finalizar Compra 🚀
              </button>
              <button className="btn-limpar" onClick={fechar}>
                Continuar Comprando
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default Carrinho;
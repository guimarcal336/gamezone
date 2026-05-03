import CardProduto from "./CardProduto";
import "./Produtos.css";

const listaProdutos = [
  { id: 1, nome: "Elden Ring", imagem: "⚔️", preco: "199,90", categoria: "RPG / Ação", descricao: "Explore um mundo aberto épico repleto de criaturas e batalhas desafiadoras.", badge: "🔥 Mais Vendido" },
  { id: 2, nome: "Cyberpunk 2077", imagem: "🤖", preco: "149,90", categoria: "RPG / FPS", descricao: "Viva na cidade futurista de Night City em uma aventura de mundo aberto.", badge: "⚡ Oferta" },
  { id: 3, nome: "FIFA 25", imagem: "⚽", preco: "299,90", categoria: "Esportes", descricao: "O futebol mais realista dos games com clubes e ligas do mundo inteiro.", badge: "🆕 Lançamento" },
  { id: 4, nome: "Minecraft", imagem: "⛏️", preco: "99,90", categoria: "Sandbox", descricao: "Construa, explore e sobreviva em um mundo infinito de blocos e aventuras.", badge: "👑 Clássico" },
  { id: 5, nome: "GTA VI", imagem: "🚗", preco: "349,90", categoria: "Ação", descricao: "O retorno épico à Vice City com a maior história da franquia até hoje.", badge: "🔥 Aguardado" },
  { id: 6, nome: "Spider-Man 2", imagem: "🕷️", preco: "249,90", categoria: "Aventura", descricao: "Balance pelo skyline de Nova York como Peter Parker e Miles Morales.", badge: "⭐ Exclusivo" },
];

function Produtos({ adicionarAoCarrinho }) {
  return (
    <section className="produtos" id="produtos">
      <div className="produtos-header">
        <p className="produtos-tag">🎮 Catálogo</p>
        <h2 className="produtos-titulo">Nossos Produtos</h2>
        <p className="produtos-subtitulo">
          Escolha entre os títulos mais populares do momento
        </p>
      </div>
      <div className="produtos-grid">
        {listaProdutos.map((produto) => (
          <CardProduto
            key={produto.id}
            produto={produto}
            adicionarAoCarrinho={adicionarAoCarrinho}
          />
        ))}
      </div>
    </section>
  );
}

export default Produtos;
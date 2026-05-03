import { useState } from "react";
import Header from "./components/Header";
import Banner from "./components/Banner";
import Produtos from "./components/Produtos";
import Sobre from "./components/Sobre";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [carrinho, setCarrinho] = useState([]);

  const adicionarAoCarrinho = (produto) => {
    setCarrinho([...carrinho, produto]);
    alert(`✅ "${produto.nome}" adicionado ao carrinho!`);
  };

  return (
    <div className="app">
      <Header totalCarrinho={carrinho.length} />
      <main>
        <Banner />
        <Produtos adicionarAoCarrinho={adicionarAoCarrinho} />
        <Sobre />
      </main>
      <Footer />
    </div>
  );
}

export default App;
import "./App.css";
import { Link } from "react-router-dom";
import { useState } from "react";

import trabalho1 from "./assets/trabalho1.jpg";
import trabalho2 from "./assets/trabalho2.jpg";
import trabalho3 from "./assets/trabalho3.jpg";
import trabalho4 from "./assets/trabalho4.jpg";
import trabalho5 from "./assets/trabalho5.jpg";
import trabalho6 from "./assets/trabalho6.jpg";
import trabalho7 from "./assets/trabalho7.jpg";
import trabalho8 from "./assets/trabalho8.jpg";
import trabalho9 from "./assets/trabalho9.jpg";
import trabalho10 from "./assets/trabalho10.jpg";
import trabalho11 from "./assets/trabalho11.jpg";
import trabalho12 from "./assets/trabalho12.jpg";

function Portfolio() {
  const [modalAberto, setModalAberto] = useState(false);
  const [itemSelecionado, setItemSelecionado] = useState(null);
  const [indexAtual, setIndexAtual] = useState(0);

  const fotos = [
    { tipo: "imagem", arquivo: trabalho1 },
    { tipo: "imagem", arquivo: trabalho2 },
    { tipo: "imagem", arquivo: trabalho3 },
    { tipo: "imagem", arquivo: trabalho4 },
    { tipo: "imagem", arquivo: trabalho5 },
    { tipo: "imagem", arquivo: trabalho6 },
    { tipo: "imagem", arquivo: trabalho7 },
    { tipo: "imagem", arquivo: trabalho8 },
    { tipo: "imagem", arquivo: trabalho9 },
    { tipo: "imagem", arquivo: trabalho10},
    {tipo: "imagem", arquivo: trabalho11},
    {tipo: "imagem", arquivo: trabalho12},

  ];

  const abrirModal = (item, index) => {
    setItemSelecionado(item);
    setIndexAtual(index);
    setModalAberto(true);
  };

  const fecharModal = () => {
    setModalAberto(false);
    setItemSelecionado(null);
  };

  const proximo = () => {
    const novoIndex = (indexAtual + 1) % fotos.length;
    setItemSelecionado(fotos[novoIndex]);
    setIndexAtual(novoIndex);
  };

  const anterior = () => {
    const novoIndex = (indexAtual - 1 + fotos.length) % fotos.length;
    setItemSelecionado(fotos[novoIndex]);
    setIndexAtual(novoIndex);
  };

  return (
    <div className="app">
      <main className="container">
        <div className="portfolio-top">
          <Link to="/" className="voltar-btn">
            ← Voltar
          </Link>

          <h1 className="portfolio-title-page">Portfólio AVS</h1>
          <p className="portfolio-subtitle-page">
            Trabalhos reais produzidos com padrão profissional.
          </p>
        </div>

        <div className="portfolio-section-avs">
          <h2 className="portfolio-section-title-avs">Mídias</h2>

          <div className="portfolio-grid-avs">
            {fotos.map((item, index) => (
              <div
                className="portfolio-card-avs portfolio-clickable"
                key={`foto-${index}`}
                onClick={() => abrirModal(item, index)}
              >
                <img
                  src={item.arquivo}
                  alt={`Trabalho ${index + 1}`}
                  className="portfolio-img-avs"
                />
              </div>
            ))}
          </div>
        </div>

        {modalAberto && itemSelecionado && (
          <div className="portfolio-modal-overlay" onClick={fecharModal}>
            <div
              className="portfolio-modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="portfolio-modal-close" onClick={fecharModal}>
                ×
              </button>

              <button className="nav-left" onClick={anterior}>
                ‹
              </button>

              <button className="nav-right" onClick={proximo}>
                ›
              </button>

              <img
                src={itemSelecionado.arquivo}
                alt="Visualização ampliada"
                className="portfolio-modal-media"
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default Portfolio;


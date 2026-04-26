import { CarrinhoContext } from "../context/CarrinhoContext.jsx"
import { useState, useContext, useEffect, useRef } from "react"
import ModalProduto from "../components/ModalProduto"

import macaImg from "../produtos/macaChaveiro.png"
import marImg from "../produtos/marChaveiro.png"
import coracaoImg from "../produtos/coracaoChaveiro.png"
import gatinhosImg from "../produtos/gatinhosBotton.png"
import capaImg from "../produtos/capaIsqueiro.png"

function Produtos() {
  const { adicionarProduto } = useContext(CarrinhoContext)
  const [produtoSelecionado, setProdutoSelecionado] = useState(null)

  const ref = useRef()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = 1
          entry.target.style.transform = "translateY(0)"
        }
      },
      { threshold: 0.2 }
    )

    if (ref.current) observer.observe(ref.current)
  }, [])

  const produtos = [
    { id: 1, nome: "Chaveiro Maçã", preco: 20, imagem: macaImg },
    { id: 2, nome: "Chaveiro do Mar", preco: 25, imagem: marImg },
    { id: 3, nome: "Chaveiro Coração", preco: 18, imagem: coracaoImg },
    { id: 4, nome: "Botton Gatinhos", preco: 12, imagem: gatinhosImg },
    { id: 5, nome: "Capa de Isqueiro", preco: 22, imagem: capaImg }
  ]

  const formatar = (valor) => valor.toFixed(2).replace(".", ",")

  return (
    <div
      ref={ref}
      id="produtos"
      className="container"
      style={{
        opacity: 0,
        transform: "translateY(50px)",
        transition: "0.8s ease"
      }}
    >
      <h2 style={{ marginBottom: "30px", textAlign: "center" }}>
        Nossos Produtos
      </h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "25px"
      }}>
        {produtos.map((prod, index) => (
          
          <div
            key={prod.id}
            className="card"
            onClick={() => setProdutoSelecionado(prod)}
            style={{
              cursor: "pointer",
              animation: `fadeUp 0.6s ease ${index * 0.1}s`,
              animationFillMode: "both"
            }}
          >

            <div style={{
              height: "190px",
              borderRadius: "12px",
              overflow: "hidden",
              marginBottom: "12px",
              background: "#F5F2EF"
            }}>
              <img
                src={prod.imagem}
                alt={prod.nome}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "0.4s"
                }}
              />
            </div>

            <h3 style={{ marginBottom: "6px" }}>
              {prod.nome}
            </h3>

            <p style={{
              color: "#666",
              marginBottom: "14px",
              fontSize: "15px"
            }}>
              R$ {formatar(prod.preco)}
            </p>

            <button
              className="botao"
              onClick={(e) => {
                e.stopPropagation()

                e.currentTarget.style.transform = "scale(0.9)"

                setTimeout(() => {
                  e.currentTarget.style.transform = "scale(1)"
                }, 100)

                adicionarProduto(prod)
              }}
            >
              Adicionar
            </button>

          </div>
        ))}
      </div>

      <ModalProduto
        produto={produtoSelecionado}
        fechar={() => setProdutoSelecionado(null)}
        adicionar={adicionarProduto}
      />
    </div>
  )
}

export default Produtos
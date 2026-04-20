import { useContext, useEffect, useState } from "react"
import { CarrinhoContext } from "../context/CarrinhoContext"

function Carrinho() {
  const {
    carrinho,
    aberto,
    setAberto,
    removerProduto,
    alterarQuantidade
  } = useContext(CarrinhoContext)

  const [visivel, setVisivel] = useState(false)
  const [animando, setAnimando] = useState(false)

  useEffect(() => {
    if (aberto) {
      setVisivel(true)
      setTimeout(() => setAnimando(true), 10)
    } else {
      setAnimando(false)
      setTimeout(() => setVisivel(false), 300)
    }
  }, [aberto])

  const total = carrinho.reduce(
    (acc, item) => acc + item.preco * item.quantidade,
    0
  )

  if (!visivel) return null

  return (
    <>
      <div
        onClick={() => setAberto(false)}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: animando ? "rgba(0,0,0,0.4)" : "rgba(0,0,0,0)",
          transition: "0.3s",
          zIndex: 999
        }}
      />

      <div style={{
        position: "fixed",
        top: 0,
        right: 0,
        width: "360px",
        height: "100dvh",
        background: "#fff",
        zIndex: 1000,
        display: "flex",
        flexDirection: "column",
        transform: animando ? "translateX(0)" : "translateX(100%)",
        transition: "0.35s cubic-bezier(0.22, 1, 0.36, 1)",
        boxShadow: "-10px 0 30px rgba(0,0,0,0.15)"
      }}>

        <div style={{ padding: "20px 20px 10px" }}>
          <h2>🛒 Carrinho</h2>
        </div>

        <div style={{
          flex: 1,
          overflowY: "auto",
          padding: "0 20px"
        }}>
          {carrinho.length === 0 ? (
            <p>Seu carrinho está vazio</p>
          ) : (
            carrinho.map(item => (
              <div key={item.id} style={{
                display: "flex",
                gap: "10px",
                marginBottom: "15px",
                padding: "10px",
                borderRadius: "10px",
                background: "#FAF9F7"
              }}>

                <img
                  src={item.imagem}
                  alt=""
                  style={{
                    width: "60px",
                    height: "60px",
                    objectFit: "cover",
                    borderRadius: "8px"
                  }}
                />

                <div style={{ flex: 1 }}>
                  <strong>{item.nome}</strong>
                  <p style={{ margin: 0 }}>R$ {item.preco}</p>

                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginTop: "6px"
                  }}>
                    <button
                      onClick={() => alterarQuantidade(item.id, -1)}
                      style={{
                        width: "28px",
                        height: "28px",
                        borderRadius: "50%",
                        border: "none",
                        background: "#eee",
                        cursor: "pointer"
                      }}
                    >
                      −
                    </button>

                    <span>{item.quantidade}</span>

                    <button
                      onClick={() => alterarQuantidade(item.id, 1)}
                      style={{
                        width: "28px",
                        height: "28px",
                        borderRadius: "50%",
                        border: "none",
                        background: "#D6A77A",
                        color: "#fff",
                        cursor: "pointer"
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => removerProduto(item.id)}
                  style={{
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    color: "red"
                  }}
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>

        <div style={{
          padding: "15px 20px",
          borderTop: "1px solid #eee",
          background: "#fff"
        }}>
          <h3>Total: R$ {total}</h3>

          <button
            style={{
              background: "#25D366",
              color: "#fff",
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              border: "none",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            Finalizar no WhatsApp
          </button>
        </div>

      </div>
    </>
  )
}

export default Carrinho
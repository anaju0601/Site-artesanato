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
  const [nome, setNome] = useState("")
  const [endereco, setEndereco] = useState("")

  const botaoQtd = {
    width: "28px",
    height: "28px",
    borderRadius: "6px",
    border: "1px solid var(--cor-borda)",
    background: "#fff",
    cursor: "pointer",
    fontWeight: "bold"
  }

  useEffect(() => {
    const nomeSalvo = localStorage.getItem("nome")
    const enderecoSalvo = localStorage.getItem("endereco")

    if (nomeSalvo) setNome(nomeSalvo)
    if (enderecoSalvo) setEndereco(enderecoSalvo)
  }, [])

  useEffect(() => {
    localStorage.setItem("nome", nome)
  }, [nome])

  useEffect(() => {
    localStorage.setItem("endereco", endereco)
  }, [endereco])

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

  const formatar = (valor) => valor.toFixed(2).replace(".", ",")

  function finalizarPedido() {
    if (carrinho.length === 0) return

    if (!nome || !endereco) {
      alert("Por favor, preencha nome e endereço")
      return
    }

    let mensagem = "Olá! Quero fazer um pedido no Ateliê da Laura 😊\n\n"
    mensagem += "🛍️ Pedido:\n"

    carrinho.forEach(item => {
      const subtotal = item.preco * item.quantidade
      mensagem += `- ${item.nome} x${item.quantidade} → R$ ${formatar(subtotal)}\n`
    })

    mensagem += `\n💰 Total: R$ ${formatar(total)}\n\n`
    mensagem += `📍 Nome: ${nome}\n`
    mensagem += `📍 Endereço: ${endereco}\n\n`
    mensagem += "Obrigado!"

    const link = `https://wa.me/5511997010723?text=${encodeURIComponent(mensagem)}`
    window.open(link, "_blank")
  }

  if (!visivel) return null

  return (
    <>
      <div
        onClick={() => setAberto(false)}
        style={{
          position: "fixed",
          inset: 0,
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

        <div style={{ padding: "20px" }}>
          <h2 style={{ color: "var(--cor-primaria)" }}>
            🛒 Seu Carrinho
          </h2>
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
              <div key={item.id} className="card" style={{
                marginBottom: "12px",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px"
              }}>

                <img
                  src={item.imagem}
                  alt=""
                  style={{
                    width: "60px",
                    height: "60px",
                    objectFit: "cover",
                    borderRadius: "10px"
                  }}
                />

                <div style={{ flex: 1 }}>
                  <strong>{item.nome}</strong>

                  <p style={{ margin: 0 }}>
                    R$ {formatar(item.preco)}
                  </p>

                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    marginTop: "6px"
                  }}>
                    <button onClick={() => alterarQuantidade(item.id, -1)} style={botaoQtd}>−</button>
                    <span>{item.quantidade}</span>
                    <button onClick={() => alterarQuantidade(item.id, 1)} style={botaoQtd}>+</button>
                  </div>
                </div>

                <button
                  onClick={() => removerProduto(item.id)}
                  style={{
                    border: "none",
                    background: "transparent",
                    fontSize: "18px",
                    cursor: "pointer",
                    color: "#999"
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
          borderTop: "1px solid var(--cor-borda)"
        }}>
          <input
            type="text"
            placeholder="Seu nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="input"
          />

          <input
            type="text"
            placeholder="Endereço para entrega"
            value={endereco}
            onChange={(e) => setEndereco(e.target.value)}
            className="input"
          />

          <h3>Total: R$ {formatar(total)}</h3>

          <button className="botao" onClick={finalizarPedido}>
            Finalizar no WhatsApp
          </button>
        </div>

      </div>
    </>
  )
}

export default Carrinho
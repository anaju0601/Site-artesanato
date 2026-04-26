import { createPortal } from "react-dom"

function ModalProduto({ produto, fechar, adicionar }) {
  if (!produto) return null

  const formatar = (valor) => valor.toFixed(2).replace(".", ",")

  function comprarAgora() {
    const mensagem = `Olá! Quero comprar:\n\n- ${produto.nome} (R$ ${formatar(produto.preco)})`
    const link = `https://wa.me/5511997010723?text=${encodeURIComponent(mensagem)}`
    window.open(link, "_blank")
  }

  return createPortal(
    <div
      onClick={fechar}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.45)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        backdropFilter: "blur(4px)",
        padding: "20px"
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "820px",
          maxWidth: "100%",
          maxHeight: "90vh",
          overflowY: "auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          background: "#fff",
          borderRadius: "18px",
          boxShadow: "0 30px 80px rgba(0,0,0,0.2)",
          animation: "fadeIn 0.3s ease"
        }}
      >

        {/* IMAGEM */}
        <div style={{
          background: "#F5F2EF",
          padding: "30px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}>
          <div style={{
            width: "100%",
            maxWidth: "300px",
            height: "400px",
            borderRadius: "16px",
            overflow: "hidden",
            position: "relative",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
          }}>
            <img
              src={produto.imagem}
              alt={produto.nome}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover"
              }}
            />

            <span style={{
              position: "absolute",
              top: "12px",
              left: "12px",
              background: "var(--cor-primaria)",
              color: "#fff",
              padding: "6px 10px",
              borderRadius: "8px",
              fontSize: "12px",
              fontWeight: "bold"
            }}>
              Feito à mão
            </span>
          </div>
        </div>

        {/* INFO */}
        <div style={{
          padding: "32px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between"
        }}>
          
          <div>
            <h2 style={{ margin: 0, fontSize: "26px" }}>
              {produto.nome}
            </h2>

            <p style={{
              color: "#666",
              lineHeight: "1.6",
              marginTop: "12px",
              fontSize: "15px"
            }}>
              Peça artesanal feita à mão com muito carinho. Cada detalhe é único,
              trazendo exclusividade e personalidade para o seu dia a dia.
            </p>

            <h2 style={{
              marginTop: "20px",
              color: "var(--cor-primaria)",
              fontSize: "26px",
              fontWeight: "600"
            }}>
              R$ {formatar(produto.preco)}
            </h2>
          </div>

          {/* BOTÕES */}
          <div style={{ marginTop: "25px" }}>

            <button
              onClick={comprarAgora}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "12px",
                border: "none",
                background: "#25D366",
                color: "#fff",
                fontWeight: "bold",
                fontSize: "14px",
                cursor: "pointer",
                marginBottom: "10px"
              }}
            >
              Comprar agora
            </button>

            <button
              className="botao"
              onClick={() => adicionar(produto)}
              style={{
                width: "100%",
                borderRadius: "12px",
                marginBottom: "10px"
              }}
            >
              Adicionar ao carrinho
            </button>

            <button
              onClick={fechar}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "12px",
                border: "1px solid var(--cor-borda)",
                background: "transparent",
                cursor: "pointer",
                fontSize: "14px"
              }}
            >
              Fechar
            </button>

          </div>
        </div>

      </div>
    </div>,
    document.body
  )
}

export default ModalProduto
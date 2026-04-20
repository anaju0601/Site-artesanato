function ModalProduto({ produto, fechar, adicionar }) {
  if (!produto) return null

  function comprarAgora() {
    const mensagem = `Olá! Quero comprar:\n\n- ${produto.nome} (R$ ${produto.preco})`
    const link = `https://wa.me/5511997010723?text=${encodeURIComponent(mensagem)}`
    window.open(link, "_blank")
  }

  return (
    <div
      onClick={fechar}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#fff",
          borderRadius: "16px",
          width: "750px",
          maxWidth: "95%",
          display: "flex",
          overflow: "hidden",
          boxShadow: "0 20px 50px rgba(0,0,0,0.2)",
          animation: "fadeIn 0.3s ease"
        }}
      >

        <div style={{
          flex: 1,
          position: "relative",
          background: "#F5F5F0"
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
            top: "15px",
            left: "15px",
            background: "#D6A77A",
            color: "#fff",
            padding: "5px 10px",
            borderRadius: "8px",
            fontSize: "12px",
            fontWeight: "bold"
          }}>
            Feito à mão
          </span>
        </div>

        <div style={{
          flex: 1,
          padding: "30px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between"
        }}>
          
          <div>
            <h2 style={{ marginTop: 0 }}>
              {produto.nome}
            </h2>

            <p style={{
              color: "#666",
              lineHeight: "1.6",
              marginTop: "10px"
            }}>
              Peça artesanal feita à mão com muito carinho. Cada detalhe é único,
              trazendo exclusividade e personalidade para o seu dia a dia.
            </p>

            <h2 style={{
              marginTop: "20px",
              color: "#333"
            }}>
              R$ {produto.preco}
            </h2>
          </div>

          <div>

            <button
              onClick={comprarAgora}
              onMouseOver={(e) => e.target.style.opacity = 0.9}
              onMouseOut={(e) => e.target.style.opacity = 1}
              style={{
                background: "#25D366",
                color: "#fff",
                border: "none",
                padding: "14px",
                width: "100%",
                borderRadius: "10px",
                cursor: "pointer",
                fontWeight: "bold",
                marginBottom: "10px",
                fontSize: "16px",
                boxShadow: "0 5px 15px rgba(37,211,102,0.4)"
              }}
            >
              Comprar agora
            </button>

            <button
              onClick={() => adicionar(produto)}
              onMouseOver={(e) => e.target.style.opacity = 0.85}
              onMouseOut={(e) => e.target.style.opacity = 1}
              style={{
                background: "#D6A77A",
                border: "none",
                padding: "14px",
                width: "100%",
                borderRadius: "10px",
                cursor: "pointer",
                fontWeight: "bold",
                marginBottom: "10px",
                transition: "0.3s"
              }}
            >
              Adicionar ao carrinho
            </button>

            <button
              onClick={fechar}
              style={{
                background: "transparent",
                border: "1px solid #ccc",
                padding: "12px",
                width: "100%",
                borderRadius: "10px",
                cursor: "pointer"
              }}
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ModalProduto
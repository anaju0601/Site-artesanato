import { useContext, useEffect, useState } from "react"
import { CarrinhoContext } from "../context/CarrinhoContext"
import carrinhoIcon from "../produtos/carrinho.png"

function Header() {
  const { carrinho, setAberto } = useContext(CarrinhoContext)

  const [animar, setAnimar] = useState(false)

  const totalItens = carrinho.reduce(
    (acc, item) => acc + item.quantidade,
    0
  )

  useEffect(() => {
    if (totalItens > 0) {
      setAnimar(true)
      setTimeout(() => setAnimar(false), 200)
    }
  }, [totalItens])

  return (
    <header style={{
      padding: "20px 25px",
      borderBottom: "1px solid #eee",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      position: "sticky",
      top: 0,
      background: "rgba(255,255,255,0.9)",
      backdropFilter: "blur(6px)",
      zIndex: 100
    }}>
      <h1 style={{
        margin: 0,
        fontSize: "22px",
        letterSpacing: "0.5px"
      }}>
        Ateliê da Laura
      </h1>

      <button
        onClick={() => setAberto(true)}
        onMouseOver={(e) => {
          e.currentTarget.style.transform = "scale(1.08)"
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = "scale(1)"
        }}
        style={{
          position: "relative",
          width: "50px",
          height: "50px",
          borderRadius: "50%",
          border: "none",
          background: "linear-gradient(135deg, #D6A77A, #C4956A)",
          cursor: "pointer",
          boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "0.2s"
        }}
      >
        <img
          src={carrinhoIcon}
          alt="Carrinho"
          style={{
            width: "20px",
            height: "20px",
            objectFit: "contain"
          }}
        />

        {totalItens > 0 && (
          <span style={{
            position: "absolute",
            top: "-6px",
            right: "-6px",
            background: "#ff4d4f",
            color: "#fff",
            borderRadius: "50%",
            minWidth: "18px",
            height: "18px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "11px",
            fontWeight: "bold",
            boxShadow: "0 3px 10px rgba(0,0,0,0.2)",
            transform: animar ? "scale(1.3)" : "scale(1)",
            transition: "0.2s"
          }}>
            {totalItens}
          </span>
        )}
      </button>
    </header>
  )
}

export default Header
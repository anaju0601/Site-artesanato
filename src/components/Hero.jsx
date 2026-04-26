import { useEffect } from "react"
import fundoHero from "../produtos/Fundo.png"

function Hero() {

  useEffect(() => {
    const handleScroll = () => {
      const hero = document.getElementById("hero")

      if (hero) {
        hero.style.backgroundPositionY = `${window.scrollY * 0.3}px`
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section
      id="hero"
      style={{
        height: "520px",
        backgroundImage: `url(${fundoHero})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        position: "relative",
        overflow: "hidden"
      }}
    >

      {/* OVERLAY */}
      <div style={{
        position: "absolute",
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.25)"
      }} />

      {/* CONTEÚDO */}
      <div style={{
        position: "relative",
        color: "#fff",
        maxWidth: "650px",
        padding: "20px"
      }}>

        <h1 style={{
          fontSize: "48px",
          marginBottom: "12px",
          textShadow: "0 5px 20px rgba(0,0,0,0.4)",
          animation: "fadeUp 0.8s ease"
        }}>
          Arte em cada detalhe
        </h1>

        <p style={{
          marginBottom: "30px",
          fontSize: "18px",
          textShadow: "0 3px 12px rgba(0,0,0,0.4)",
          animation: "fadeUp 1s ease"
        }}>
          Peças artesanais únicas feitas à mão 💫
        </p>

        <button
          className="botao"
          onClick={() => {
            document.getElementById("produtos").scrollIntoView({ behavior: "smooth" })
          }}
          style={{
            padding: "14px 36px",
            borderRadius: "30px",
            fontSize: "16px",
            animation: "fadeUp 1.2s ease"
          }}
        >
          Ver produtos
        </button>

      </div>
    </section>
  )
}

export default Hero
import { useEffect } from "react"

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
        height: "500px",
        backgroundImage: "url('https://images.unsplash.com/photo-1519710164239-da123dc03ef4')",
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
      
      <div style={{
        position: "absolute",
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.3)"
      }} />

      <div style={{
        position: "relative",
        color: "#fff",
        maxWidth: "650px",
        padding: "20px"
      }}>

        <h1 style={{
          fontSize: "46px",
          marginBottom: "12px",
          textShadow: "0 5px 20px rgba(0,0,0,0.4)",
          animation: "fadeUp 0.8s ease"
        }}>
          Peças artesanais únicas
        </h1>

        <p style={{
          marginBottom: "30px",
          fontSize: "18px",
          textShadow: "0 3px 12px rgba(0,0,0,0.4)",
          animation: "fadeUp 1s ease"
        }}>
          Feitas à mão com carinho
        </p>

        <button
          onClick={() => {
            document.getElementById("produtos").scrollIntoView({ behavior: "smooth" })
          }}
          onMouseOver={(e) => {
            e.target.style.transform = "scale(1.08)"
          }}
          onMouseOut={(e) => {
            e.target.style.transform = "scale(1)"
          }}
          style={{
            background: "#D6A77A",
            border: "none",
            padding: "15px 38px",
            borderRadius: "30px",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "16px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
            transition: "0.3s",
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
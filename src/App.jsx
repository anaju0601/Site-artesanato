import Header from "./components/Header"
import Hero from "./components/Hero"
import Produtos from "./pages/Produtos"
import Carrinho from "./components/Carrinho"

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Produtos />
      </main>

      <Carrinho />
    </>
  )
}

export default App
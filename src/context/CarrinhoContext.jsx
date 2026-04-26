import { createContext, useState, useEffect } from "react"

export const CarrinhoContext = createContext()

export function CarrinhoProvider({ children }) {
  const [carrinho, setCarrinho] = useState(() => {
    const salvo = localStorage.getItem("carrinho")
    return salvo ? JSON.parse(salvo) : []
  })

  const [aberto, setAberto] = useState(false)

  useEffect(() => {
    localStorage.setItem("carrinho", JSON.stringify(carrinho))
  }, [carrinho])

  function adicionarProduto(produto) {
    setCarrinho(prev => {
      const existe = prev.find(item => item.id === produto.id)

      if (existe) {
        return prev.map(item =>
          item.id === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        )
      }

      return [...prev, { ...produto, quantidade: 1 }]
    })
  }

  function removerProduto(id) {
    setCarrinho(prev => prev.filter(item => item.id !== id))
  }

  function alterarQuantidade(id, delta) {
    setCarrinho(prev =>
      prev
        .map(item =>
          item.id === id
            ? { ...item, quantidade: item.quantidade + delta }
            : item
        )
        .filter(item => item.quantidade > 0)
    )
  }

  return (
    <CarrinhoContext.Provider
      value={{
        carrinho,
        adicionarProduto,
        removerProduto,
        alterarQuantidade,
        aberto,
        setAberto
      }}
    >
      {children}
    </CarrinhoContext.Provider>
  )
}
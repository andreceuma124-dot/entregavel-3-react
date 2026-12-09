import { useState } from 'react'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Contador from './components/Contador/Contador'
import ProdutoCard from './components/ProdutoCard/ProdutoCard'
import Carrinho from './components/Carrinho/Carrinho'
import Checkout from './components/Checkout/Checkout'
import { produtos } from './data/produtos'

function App() {
  // Estado do carrinho: array de itens { id, nome, preco, emoji, quantidade }
  const [carrinho, setCarrinho] = useState([])
  // Guarda o id do último produto adicionado, para o feedback visual do botão
  const [adicionadoId, setAdicionadoId] = useState(null)
  // Mensagem de sucesso depois de finalizar a compra
  const [mensagemSucesso, setMensagemSucesso] = useState('')

  function adicionarAoCarrinho(produto) {
    const itemExistente = carrinho.find((item) => item.id === produto.id)

    if (itemExistente) {
      // Já está no carrinho: cria um NOVO array, com uma NOVA cópia do item (spread)
      setCarrinho(
        carrinho.map((item) =>
          item.id === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item,
        ),
      )
    } else {
      // Novo item: copia o array atual com spread e acrescenta o item no final
      setCarrinho([...carrinho, { ...produto, quantidade: 1 }])
    }

    setMensagemSucesso('')

    // Feedback visual no botão por 1,5 segundo
    setAdicionadoId(produto.id)
    setTimeout(() => setAdicionadoId(null), 1500)
  }

  function aumentarQuantidade(id) {
    setCarrinho(
      carrinho.map((item) =>
        item.id === id ? { ...item, quantidade: item.quantidade + 1 } : item,
      ),
    )
  }

  function diminuirQuantidade(id) {
    setCarrinho(
      carrinho
        .map((item) =>
          item.id === id ? { ...item, quantidade: item.quantidade - 1 } : item,
        )
        .filter((item) => item.quantidade > 0),
    )
  }

  function removerDoCarrinho(id) {
    // filter devolve um novo array sem o item removido
    setCarrinho(carrinho.filter((item) => item.id !== id))
  }

  function finalizarCompra(nome) {
    setCarrinho([])
    setMensagemSucesso(`Obrigado pela compra, ${nome}! Seu pedido foi realizado.`)
  }

  // Valores derivados do estado (calculados a cada renderização)
  const total = carrinho.reduce(
    (soma, item) => soma + item.preco * item.quantidade,
    0,
  )
  const quantidadeItens = carrinho.reduce(
    (soma, item) => soma + item.quantidade,
    0,
  )

  return (
    <div className="flex min-h-screen flex-col bg-gray-100">
      <Header titulo="Loja React" quantidadeItens={quantidadeItens} />

      <main className="mx-auto w-full max-w-5xl flex-1 space-y-10 px-4 py-8">
        {mensagemSucesso && (
          <div
            role="alert"
            className="rounded-lg border-l-4 border-green-500 bg-green-100 p-4 text-green-800"
          >
            <p className="font-bold">Compra finalizada!</p>
            <p className="text-sm">{mensagemSucesso}</p>
          </div>
        )}

        <Contador />

        <section>
          <h2 className="mb-4 text-xl font-bold text-gray-800">Produtos</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {produtos.map((produto) => (
              <ProdutoCard
                key={produto.id}
                produto={produto}
                adicionado={adicionadoId === produto.id}
                onAdicionar={adicionarAoCarrinho}
              />
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Carrinho
            itens={carrinho}
            total={total}
            onAumentar={aumentarQuantidade}
            onDiminuir={diminuirQuantidade}
            onRemover={removerDoCarrinho}
          />
          <Checkout
            carrinhoVazio={carrinho.length === 0}
            onFinalizar={finalizarCompra}
          />
        </div>
      </main>

      <Footer texto="© 2026 - Carrinho de compras com React e Tailwind CSS" />
    </div>
  )
}

export default App

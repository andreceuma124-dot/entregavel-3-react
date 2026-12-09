import clsx from 'clsx'
import { formatarMoeda } from '../../utils/formatarMoeda'

function ProdutoCard({ produto, adicionado, onAdicionar }) {
  return (
    <article className="flex flex-col items-center rounded-xl bg-white p-5 text-center shadow-md">
      <span className="mb-3 text-5xl" aria-hidden="true">
        {produto.emoji}
      </span>
      <h3 className="mb-1 font-semibold text-gray-800">{produto.nome}</h3>
      <p className="mb-4 text-lg font-bold text-indigo-600">
        {formatarMoeda(produto.preco)}
      </p>

      {/* Feedback visual: o botão muda de cor e texto quando o item é adicionado */}
      <button
        type="button"
        onClick={() => onAdicionar(produto)}
        className={clsx(
          'w-full rounded-lg px-4 py-2 text-sm font-semibold text-white transition-colors duration-200',
          adicionado
            ? 'bg-green-600 hover:bg-green-600'
            : 'bg-indigo-600 hover:bg-indigo-700',
        )}
      >
        {adicionado ? '✓ Adicionado!' : 'Adicionar ao carrinho'}
      </button>
    </article>
  )
}

export default ProdutoCard

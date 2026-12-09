import { formatarMoeda } from '../../utils/formatarMoeda'

function Carrinho({ itens, total, onAumentar, onDiminuir, onRemover }) {
  return (
    <section className="rounded-xl bg-white p-6 shadow-md">
      <h2 className="mb-4 text-lg font-bold text-gray-800">Seu carrinho</h2>

      {itens.length === 0 ? (
        <p className="rounded-lg bg-gray-50 p-4 text-center text-gray-500">
          Seu carrinho está vazio. Adicione um produto!
        </p>
      ) : (
        <ul className="divide-y divide-gray-200">
          {itens.map((item) => (
            <li
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-3 py-3"
            >
              <div>
                <p className="font-semibold text-gray-800">
                  {item.emoji} {item.nome}
                </p>
                <p className="text-sm text-gray-500">
                  {formatarMoeda(item.preco)} cada
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onDiminuir(item.id)}
                  aria-label={`Diminuir quantidade de ${item.nome}`}
                  className="h-8 w-8 rounded-lg bg-gray-200 font-bold text-gray-800 hover:bg-gray-300"
                >
                  −
                </button>
                <span className="w-6 text-center font-semibold">
                  {item.quantidade}
                </span>
                <button
                  type="button"
                  onClick={() => onAumentar(item.id)}
                  aria-label={`Aumentar quantidade de ${item.nome}`}
                  className="h-8 w-8 rounded-lg bg-gray-200 font-bold text-gray-800 hover:bg-gray-300"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => onRemover(item.id)}
                  className="ml-2 rounded-lg bg-red-100 px-3 py-1 text-sm font-semibold text-red-700 hover:bg-red-200"
                >
                  Remover
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 flex items-center justify-between border-t border-gray-200 pt-4">
        <span className="font-semibold text-gray-700">Total</span>
        <span className="text-2xl font-bold text-indigo-600">
          {formatarMoeda(total)}
        </span>
      </div>
    </section>
  )
}

export default Carrinho

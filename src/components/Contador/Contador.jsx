import { useState } from 'react'

// Parte 1: contador simples para entender o ciclo de re-renderização.
// useState retorna [valorAtual, funcaoAtualizadora].
function Contador() {
  const [contador, setContador] = useState(0)

  // Sempre que setContador é chamado, o React re-renderiza este componente
  // e a função Contador() roda de novo com o valor atualizado.
  console.log('Contador renderizou com valor:', contador)

  return (
    <section className="mx-auto w-full max-w-sm rounded-xl bg-white p-6 text-center shadow-md">
      <h2 className="mb-1 text-lg font-bold text-gray-800">Contador</h2>
      <p className="mb-4 text-sm text-gray-500">
        Cada clique atualiza o estado e re-renderiza o componente.
      </p>

      <p className="mb-4 text-5xl font-bold text-indigo-600">{contador}</p>

      <div className="flex justify-center gap-3">
        <button
          type="button"
          onClick={() => setContador(contador - 1)}
          className="rounded-lg bg-gray-200 px-4 py-2 font-semibold text-gray-800 transition-colors hover:bg-gray-300"
        >
          − 1
        </button>
        <button
          type="button"
          onClick={() => setContador(0)}
          className="rounded-lg bg-gray-200 px-4 py-2 font-semibold text-gray-800 transition-colors hover:bg-gray-300"
        >
          Zerar
        </button>
        <button
          type="button"
          onClick={() => setContador(contador + 1)}
          className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-indigo-700"
        >
          + 1
        </button>
      </div>
    </section>
  )
}

export default Contador

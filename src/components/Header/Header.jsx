function Header({ titulo, quantidadeItens }) {
  return (
    <header className="bg-indigo-600 px-4 py-5 text-white shadow">
      <div className="mx-auto flex max-w-5xl items-center justify-between">
        <h1 className="text-xl font-bold md:text-2xl">{titulo}</h1>
        <span className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-indigo-600">
          🛒 {quantidadeItens} {quantidadeItens === 1 ? 'item' : 'itens'}
        </span>
      </div>
    </header>
  )
}

export default Header

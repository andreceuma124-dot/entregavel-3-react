import { useState } from 'react'
import clsx from 'clsx'

const formInicial = { nome: '', email: '' }

// Parte 3: formulário de checkout com validação simples.
function Checkout({ carrinhoVazio, onFinalizar }) {
  const [form, setForm] = useState(formInicial)
  const [erros, setErros] = useState({})

  function handleChange(evento) {
    const { name, value } = evento.target
    // Spread: copia o objeto atual e troca só o campo que mudou
    setForm({ ...form, [name]: value })

    // Ao digitar, remove o erro daquele campo
    if (erros[name]) {
      setErros({ ...erros, [name]: '' })
    }
  }

  function validar() {
    const novosErros = {}

    if (form.nome.trim() === '') {
      novosErros.nome = 'O nome é obrigatório.'
    }

    if (form.email.trim() === '') {
      novosErros.email = 'O e-mail é obrigatório.'
    } else if (!form.email.includes('@')) {
      novosErros.email = 'Digite um e-mail válido.'
    }

    return novosErros
  }

  function handleSubmit(evento) {
    evento.preventDefault() // impede o recarregamento da página

    const novosErros = validar()
    setErros(novosErros)

    if (Object.keys(novosErros).length === 0) {
      onFinalizar(form.nome)
      setForm(formInicial)
    }
  }

  return (
    <section className="rounded-xl bg-white p-6 shadow-md">
      <h2 className="mb-4 text-lg font-bold text-gray-800">Checkout</h2>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="nome" className="text-sm font-medium text-gray-700">
            Nome
          </label>
          <input
            id="nome"
            name="nome"
            type="text"
            value={form.nome}
            onChange={handleChange}
            placeholder="Digite seu nome"
            className={clsx(
              'w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2',
              erros.nome
                ? 'border-red-500 focus:ring-red-200'
                : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-200',
            )}
          />
          {erros.nome && (
            <p className="text-sm font-medium text-red-600">{erros.nome}</p>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-sm font-medium text-gray-700">
            E-mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="voce@exemplo.com"
            className={clsx(
              'w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2',
              erros.email
                ? 'border-red-500 focus:ring-red-200'
                : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-200',
            )}
          />
          {erros.email && (
            <p className="text-sm font-medium text-red-600">{erros.email}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={carrinhoVazio}
          className="w-full rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Finalizar compra
        </button>
        {carrinhoVazio && (
          <p className="text-center text-sm text-gray-500">
            Adicione itens ao carrinho para finalizar.
          </p>
        )}
      </form>
    </section>
  )
}

export default Checkout

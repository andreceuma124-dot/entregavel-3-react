# Carrinho de Compras com React + Tailwind CSS

App interativa com estado (`useState`): contador, lista de produtos, carrinho com cálculo de total e formulário de checkout com validação.

## Como executar

```bash
npm install
npm run dev
```

Depois, abra o endereço exibido no terminal (normalmente `http://localhost:5173`).

## Estrutura do projeto

```
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx
    ├── data/produtos.js
    ├── utils/formatarMoeda.js
    └── components/
        ├── Header/Header.jsx
        ├── Footer/Footer.jsx
        ├── Contador/Contador.jsx
        ├── ProdutoCard/ProdutoCard.jsx
        ├── Carrinho/Carrinho.jsx
        └── Checkout/Checkout.jsx
```

## O que foi implementado

- **Parte 1:** componente `Contador` com `useState`. Cada clique chama a função atualizadora, e o React re-renderiza o componente com o novo valor (o `console.log` no componente mostra isso a cada renderização).
- **Parte 2:** lista de produtos e carrinho de compras.
  - O estado do carrinho fica no `App`, num array de itens.
  - Adicionar: `setCarrinho([...carrinho, { ...produto, quantidade: 1 }])`. Se o produto já está no carrinho, a quantidade é aumentada com `map` e spread no objeto (`{ ...item, quantidade: item.quantidade + 1 }`).
  - Remover: `carrinho.filter((item) => item.id !== id)`. Também é possível aumentar e diminuir a quantidade; ao chegar a zero, o item sai do carrinho.
  - O valor total é calculado com `reduce` a cada renderização.
  - Feedback visual: ao adicionar, o botão fica verde e mostra "✓ Adicionado!" por 1,5 segundo.
- **Parte 3:** formulário de checkout. Se o campo **nome** estiver vazio ao enviar, o campo ganha borda vermelha (`border-red-500`) e aparece a mensagem "O nome é obrigatório.". O e-mail também é validado. Ao digitar, o erro daquele campo some. Com o carrinho vazio, o botão de finalizar fica desabilitado.
- **Parte 4:** reflexão abaixo.

## Reflexão: por que não mutar o estado diretamente e qual a importância do spread operator?

### Por que não devemos mutar o estado diretamente (`carrinho.push(item)`)?

O React decide se precisa re-renderizar um componente comparando o valor **antigo** do estado com o **novo** valor passado para a função atualizadora (`setCarrinho`). Para arrays e objetos, essa comparação é feita pela **referência** (o endereço na memória), e não pelo conteúdo.

Quando fazemos `carrinho.push(item)`, o array continua sendo o **mesmo objeto** na memória, só que com um item a mais. Se depois chamarmos `setCarrinho(carrinho)`, o React compara a referência nova com a antiga, vê que são iguais e **conclui que nada mudou**, então a tela não é atualizada. O dado muda, mas a interface fica desatualizada, o que causa bugs difíceis de entender.

Além disso, mutar o estado:
- quebra a previsibilidade: o React trata o estado como algo que só muda pela função atualizadora, e alterações "por fora" podem se perder ou aparecer em momentos inesperados;
- dificulta a depuração, porque não há como saber o valor anterior do estado (ele foi sobrescrito);
- pode causar problemas com otimizações do React e com o `StrictMode`.

### Qual a importância do spread operator (`[...carrinho, item]`)?

O spread operator **cria uma cópia** do array (ou do objeto) e permite acrescentar ou trocar valores nessa cópia, sem tocar no original. Em `setCarrinho([...carrinho, item])`, passamos para o React um **novo array**, com outra referência. Ao comparar, ele percebe que é diferente, **re-renderiza** o componente e a interface acompanha o estado.

Esse é o princípio da **imutabilidade**: em vez de alterar os dados existentes, criamos novos dados a partir dos antigos. Exemplos usados neste projeto:

```jsx
// Adicionar: novo array com o item no final
setCarrinho([...carrinho, { ...produto, quantidade: 1 }])

// Alterar um item: novo objeto com a quantidade atualizada
{ ...item, quantidade: item.quantidade + 1 }

// Remover: filter devolve um novo array
setCarrinho(carrinho.filter((item) => item.id !== id))

// Atualizar um campo do formulário
setForm({ ...form, [name]: value })
```

Em resumo: o spread operator (junto com `map` e `filter`, que também devolvem novos arrays) garante que o React perceba a mudança, mantém o estado anterior intacto e torna o código mais previsível e fácil de depurar.

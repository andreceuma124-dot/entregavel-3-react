// Formata um número como moeda brasileira (ex.: 1299.9 -> "R$ 1.299,90")
export function formatarMoeda(valor) {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

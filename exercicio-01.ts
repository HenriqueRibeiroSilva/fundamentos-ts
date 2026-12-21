// Retorna o maior número de uma lista, sem usar Math.max.
// Ideia (a das cartas): começo com a primeira carta na mão e comparo com cada
// uma das próximas; se a nova for maior, troco a que estou segurando.
// Lista vazia: não existe "maior", então retorna null.
function maiorNumero(numeros: number[]): number | null {
  if (numeros.length === 0) {
    return null;
  }

  let maior = numeros[0];

  for (let i = 1; i < numeros.length; i++) {
    if (numeros[i] > maior) {
      maior = numeros[i];
    }
  }

  return maior;
}

// Testes à mão: rode e compare com o esperado.
console.log(maiorNumero([3, 9, 2, 7]));   // esperado: 9
console.log(maiorNumero([-5, -1, -8]));   // esperado: -1
console.log(maiorNumero([4]));            // esperado: 4
console.log(maiorNumero([]));             // esperado: null

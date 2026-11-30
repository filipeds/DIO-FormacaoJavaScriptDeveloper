const N = parseInt(gets());
let maiorPar = -Infinity;
let menorImpar = Infinity;

for (let i = 0; i < N; i++) {
  const numero = parseInt(gets());
  if (numero % 2 === 0) {
    maiorPar = Math.max(maiorPar, numero);
  } else {
    menorImpar = Math.min(menorImpar, numero);
  }
}

print('Maior número par: ' + maiorPar);
print('Menor número impar: ' + menorImpar);

# Desafio 03 — Cálculo Salarial

Calcula o salário a transferir: `(salário - imposto) + benefícios`, com duas casas decimais.

| Salário bruto | Alíquota |
|---|---|
| até R$ 1100,00 | 5% |
| de R$ 1100,01 a R$ 2500,00 | 10% |
| acima de R$ 2500,00 | 15% |

A tabela de exemplos do enunciado traz `1045.00` para a entrada 1100/50 e `2960.00` para 3000/400. Pelas alíquotas do próprio enunciado os resultados são `1095.00` e `2950.00`, que é o que os testes locais verificam.

**Conceitos:** funções, condicionais e `toFixed`.

**Testar:** `npm test` na raiz do repositório.

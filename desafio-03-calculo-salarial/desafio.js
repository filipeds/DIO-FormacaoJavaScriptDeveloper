function calcularImposto(salario) {
  if (salario <= 1100) return salario * 0.05;
  if (salario <= 2500) return salario * 0.10;
  return salario * 0.15;
}

const valorSalario = parseFloat(gets());
const valorBeneficios = parseFloat(gets());

const saida = valorSalario - calcularImposto(valorSalario) + valorBeneficios;
print(saida.toFixed(2));

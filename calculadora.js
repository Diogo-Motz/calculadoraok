function somar(a, b) {
 
  if (a == null || b == null) {
    throw new Error('Parâmetros não podem ser nulos ou indefinidos');
  }
  return a + b;
}

function subtrair(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function dividir(a, b) {
  if (b === 0) {
    throw new Error('Divisor não pode ser zero');
  }
  return a / b;
}


function porcentagem(a, b) {
  if (b === 0) {
    throw new Error('O valor total não pode ser zero');
  }
  return (a / b) * 100;
}

module.exports = {
  somar,
  subtrair,
  multiplicar,
  dividir,
  porcentagem
};



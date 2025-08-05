// Importe também a função porcentagem
const {
  somar,
  subtrair,
  multiplicar,
  dividir,
  porcentagem
} = require('./calculadora');

test('deve somar dois números corretamente', () => {
  expect(somar(5, 3)).toBe(8);
});

test('deve subtrair dois números corretamente', () => {
  expect(subtrair(10, 4)).toBe(6);
});

test('deve multiplicar dois números corretamente', () => {
  expect(multiplicar(4, 3)).toBe(12);
});

test('deve dividir dois números corretamente', () => {
  expect(dividir(9, 3)).toBe(3);
});

test('deve lançar erro ao dividir por zero', () => {
  expect(() => dividir(10, 0)).toThrow('Divisor não pode ser zero');
});

// teste com números negativos
test('deve somar números negativos corretamente', () => {
  expect(somar(-5, -3)).toBe(-8);
});

// teste com null ou undefined
test('deve lançar erro ao somar valores nulos ou indefinidos', () => {
  expect(() => somar(null, 3)).toThrow();
  expect(() => somar(undefined, 3)).toThrow();
});

// teste da porcentagem
test('deve calcular a porcentagem corretamente', () => {
  expect(porcentagem(50, 200)).toBe(25);
});

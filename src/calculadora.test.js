const { soma, subtrai, multiplica } = require("../src/calculadora");

describe("Calculadora", () => {
  test("soma: 2 + 3 deve retornar 5", () => {
    expect(soma(2, 3)).toBe(5);
  });

  test("subtrai: 10 - 4 deve retornar 6", () => {
    expect(subtrai(10, 4)).toBe(6);
  });

  test("multiplica: 3 * 4 deve retornar 12", () => {
    expect(multiplica(3, 4)).toBe(12);
  });
});

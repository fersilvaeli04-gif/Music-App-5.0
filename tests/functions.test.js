import { sumArray, countWords, findMax, isDivisible } from '../src/functions';

describe('sumArray', () => {
  test('suma un arreglo de números positivos', () => {
    expect(sumArray([1, 2, 3, 4])).toBe(10);
  });

  test('suma un arreglo de números negativos', () => {
    expect(sumArray([-1, -2, -3])).toBe(-6);
  });

  test('retorna 0 con un arreglo vacío', () => {
    expect(sumArray([])).toBe(0);
  });

  test('suma correctamente un arreglo que incluye 0', () => {
    expect(sumArray([0, 5, 0, 10])).toBe(15);
  });
});

describe('countWords', () => {
  test('cuenta las palabras de una cadena normal', () => {
    expect(countWords('Hola mundo esto es una prueba')).toBe(6);
  });

  test('ignora los espacios al inicio y al final', () => {
    expect(countWords('   Hola mundo   ')).toBe(2);
  });

  test('retorna 0 con una cadena vacía', () => {
    expect(countWords('')).toBe(0);
  });

  test('ignora los espacios consecutivos entre palabras', () => {
    expect(countWords('Hola     mundo    cruel')).toBe(3);
  });
});

describe('findMax', () => {
  test('encuentra el máximo en un arreglo de positivos', () => {
    expect(findMax([5, 2, 9, 3])).toBe(9);
  });

  test('encuentra el máximo en un arreglo de negativos', () => {
    expect(findMax([-8, -3, -15, -1])).toBe(-1);
  });

  test('retorna null con un arreglo vacío', () => {
    expect(findMax([])).toBeNull();
  });

  test('retorna el valor cuando todos los números son iguales', () => {
    expect(findMax([7, 7, 7, 7])).toBe(7);
  });
});

describe('isDivisible', () => {
  test('retorna true con números divisibles', () => {
    expect(isDivisible(10, 2)).toBe(true);
  });

  test('retorna false con números no divisibles', () => {
    expect(isDivisible(10, 3)).toBe(false);
  });

  test('retorna un mensaje de error cuando el divisor es 0', () => {
    expect(isDivisible(10, 0)).toBe('No se puede dividir entre cero');
  });

  test('funciona con números negativos', () => {
    expect(isDivisible(-10, 2)).toBe(true);
    expect(isDivisible(10, -5)).toBe(true);
    expect(isDivisible(-10, -3)).toBe(false);
  });
});

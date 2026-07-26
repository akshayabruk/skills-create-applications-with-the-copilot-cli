const Calculator = require('../calculator');

describe('Calculator', () => {
  let calculator;

  beforeEach(() => {
    calculator = new Calculator();
  });

  describe('Addition', () => {
    test('should add two positive numbers', () => {
      expect(calculator.add(2, 3)).toBe(5);
    });

    test('should add positive and negative numbers', () => {
      expect(calculator.add(10, -4)).toBe(6);
    });

    test('should add two negative numbers', () => {
      expect(calculator.add(-5, -3)).toBe(-8);
    });

    test('should add zero to a number', () => {
      expect(calculator.add(5, 0)).toBe(5);
    });

    test('should add decimal numbers', () => {
      expect(calculator.add(2.5, 1.5)).toBe(4);
    });

    test('should add two zeros', () => {
      expect(calculator.add(0, 0)).toBe(0);
    });

    test('should handle large numbers', () => {
      expect(calculator.add(1000000, 2000000)).toBe(3000000);
    });
  });

  describe('Subtraction', () => {
    test('should subtract two positive numbers', () => {
      expect(calculator.subtract(10, 4)).toBe(6);
    });

    test('should subtract and get negative result', () => {
      expect(calculator.subtract(5, 10)).toBe(-5);
    });

    test('should subtract negative from positive', () => {
      expect(calculator.subtract(10, -5)).toBe(15);
    });

    test('should subtract two negative numbers', () => {
      expect(calculator.subtract(-5, -3)).toBe(-2);
    });

    test('should subtract zero from a number', () => {
      expect(calculator.subtract(10, 0)).toBe(10);
    });

    test('should subtract decimal numbers', () => {
      expect(calculator.subtract(10.5, 2.5)).toBe(8);
    });

    test('should subtract number from itself', () => {
      expect(calculator.subtract(7, 7)).toBe(0);
    });
  });

  describe('Multiplication', () => {
    test('should multiply two positive numbers', () => {
      expect(calculator.multiply(45, 2)).toBe(90);
    });

    test('should multiply positive by negative', () => {
      expect(calculator.multiply(5, -3)).toBe(-15);
    });

    test('should multiply two negative numbers', () => {
      expect(calculator.multiply(-4, -5)).toBe(20);
    });

    test('should multiply by zero', () => {
      expect(calculator.multiply(100, 0)).toBe(0);
    });

    test('should multiply by one', () => {
      expect(calculator.multiply(7, 1)).toBe(7);
    });

    test('should multiply decimal numbers', () => {
      expect(calculator.multiply(2.5, 4)).toBe(10);
    });

    test('should handle large numbers', () => {
      expect(calculator.multiply(1000, 2000)).toBe(2000000);
    });

    test('should multiply small decimal numbers', () => {
      expect(calculator.multiply(0.1, 0.2)).toBeCloseTo(0.02);
    });
  });

  describe('Division', () => {
    test('should divide two positive numbers', () => {
      expect(calculator.divide(20, 5)).toBe(4);
    });

    test('should divide and return decimal', () => {
      expect(calculator.divide(10, 4)).toBe(2.5);
    });

    test('should divide positive by negative', () => {
      expect(calculator.divide(10, -2)).toBe(-5);
    });

    test('should divide two negative numbers', () => {
      expect(calculator.divide(-20, -5)).toBe(4);
    });

    test('should divide number by one', () => {
      expect(calculator.divide(7, 1)).toBe(7);
    });

    test('should divide zero by a number', () => {
      expect(calculator.divide(0, 5)).toBe(0);
    });

    test('should divide decimal numbers', () => {
      expect(calculator.divide(7.5, 2.5)).toBe(3);
    });

    test('should throw error when dividing by zero', () => {
      expect(() => {
        calculator.divide(10, 0);
      }).toThrow('Cannot divide by zero');
    });

    test('should throw error when dividing zero by zero', () => {
      expect(() => {
        calculator.divide(0, 0);
      }).toThrow('Cannot divide by zero');
    });

    test('should handle very small divisors', () => {
      expect(calculator.divide(1, 0.001)).toBe(1000);
    });
  });

  describe('Integration Tests', () => {
    test('should handle example operations from calculator image', () => {
      expect(calculator.add(2, 3)).toBe(5);
      expect(calculator.subtract(10, 4)).toBe(6);
      expect(calculator.multiply(45, 2)).toBe(90);
      expect(calculator.divide(20, 5)).toBe(4);
    });

    test('should chain multiple operations correctly', () => {
      const result1 = calculator.add(10, 5);
      const result2 = calculator.multiply(result1, 2);
      const result3 = calculator.divide(result2, 5);
      expect(result3).toBe(6);
    });

    test('should handle complex mixed operations', () => {
      const a = calculator.add(5, 3);
      const b = calculator.multiply(a, 2);
      const c = calculator.subtract(b, 6);
      const d = calculator.divide(c, 2);
      expect(d).toBe(5);
    });
  });

  describe('Modulo', () => {
    test('should calculate modulo with positive numbers', () => {
      expect(calculator.modulo(5, 2)).toBe(1);
    });

    test('should calculate modulo with result of zero', () => {
      expect(calculator.modulo(10, 5)).toBe(0);
    });

    test('should calculate modulo with positive and negative numbers', () => {
      expect(calculator.modulo(10, -3)).toBe(1);
    });

    test('should calculate modulo with two negative numbers', () => {
      expect(calculator.modulo(-10, -3)).toBe(-1);
    });

    test('should calculate modulo with negative and positive numbers', () => {
      expect(calculator.modulo(-5, 2)).toBe(-1);
    });

    test('should throw error when modulo by zero', () => {
      expect(() => {
        calculator.modulo(10, 0);
      }).toThrow('Cannot perform modulo by zero');
    });

    test('should handle modulo with large numbers', () => {
      expect(calculator.modulo(1000, 7)).toBe(6);
    });
  });

  describe('Power', () => {
    test('should calculate power with positive base and exponent', () => {
      expect(calculator.power(2, 3)).toBe(8);
    });

    test('should calculate power with exponent of zero', () => {
      expect(calculator.power(5, 0)).toBe(1);
    });

    test('should calculate power with exponent of one', () => {
      expect(calculator.power(7, 1)).toBe(7);
    });

    test('should calculate power with negative exponent', () => {
      expect(calculator.power(2, -2)).toBe(0.25);
    });

    test('should calculate power with negative base', () => {
      expect(calculator.power(-2, 3)).toBe(-8);
    });

    test('should calculate power with negative base and even exponent', () => {
      expect(calculator.power(-2, 2)).toBe(4);
    });

    test('should calculate power with decimal base', () => {
      expect(calculator.power(2.5, 2)).toBe(6.25);
    });

    test('should calculate power with decimal exponent', () => {
      expect(calculator.power(16, 0.5)).toBe(4);
    });

    test('should handle large exponents', () => {
      expect(calculator.power(10, 3)).toBe(1000);
    });
  });

  describe('Square Root', () => {
    test('should calculate square root of positive number', () => {
      expect(calculator.squareRoot(16)).toBe(4);
    });

    test('should calculate square root of perfect square', () => {
      expect(calculator.squareRoot(25)).toBe(5);
    });

    test('should calculate square root of zero', () => {
      expect(calculator.squareRoot(0)).toBe(0);
    });

    test('should calculate square root of one', () => {
      expect(calculator.squareRoot(1)).toBe(1);
    });

    test('should calculate square root of non-perfect square', () => {
      expect(calculator.squareRoot(2)).toBeCloseTo(1.414, 3);
    });

    test('should calculate square root of decimal number', () => {
      expect(calculator.squareRoot(2.25)).toBe(1.5);
    });

    test('should calculate square root of large number', () => {
      expect(calculator.squareRoot(10000)).toBe(100);
    });

    test('should throw error when square root of negative number', () => {
      expect(() => {
        calculator.squareRoot(-1);
      }).toThrow('Cannot calculate square root of negative number');
    });

    test('should throw error when square root of negative decimal', () => {
      expect(() => {
        calculator.squareRoot(-16);
      }).toThrow('Cannot calculate square root of negative number');
    });
  });

  describe('Extended Integration Tests', () => {
    test('should handle example operations from extended calculator image', () => {
      expect(calculator.modulo(5, 2)).toBe(1);
      expect(calculator.power(2, 3)).toBe(8);
      expect(calculator.squareRoot(16)).toBe(4);
    });

    test('should combine basic and advanced operations', () => {
      const a = calculator.add(10, 5);
      const b = calculator.power(a, 2);
      const c = calculator.modulo(b, 7);
      expect(c).toBe(1);
    });

    test('should use square root in complex calculation', () => {
      const a = calculator.multiply(4, 4);
      const b = calculator.squareRoot(a);
      expect(b).toBe(4);
    });

    test('should chain power operations', () => {
      const a = calculator.power(2, 3);
      const b = calculator.power(a, 2);
      expect(b).toBe(64);
    });
  });
});

#!/usr/bin/env node

/**
 * Node.js CLI Calculator App
 * Supports basic arithmetic operations:
 * - Addition (+)
 * - Subtraction (-)
 * - Multiplication (×)
 * - Division (÷)
 * And advanced mathematical operations:
 * - Modulo (%)
 * - Exponentiation (^)
 * - Square Root (√)
 */

class Calculator {
  /**
   * Addition - Adds two numbers together
   * @param {number} a - First number
   * @param {number} b - Second number
   * @returns {number} Sum of a and b
   */
  add(a, b) {
    return a + b;
  }

  /**
   * Subtraction - Subtracts b from a
   * @param {number} a - First number
   * @param {number} b - Second number
   * @returns {number} Difference of a and b
   */
  subtract(a, b) {
    return a - b;
  }

  /**
   * Multiplication - Multiplies two numbers
   * @param {number} a - First number
   * @param {number} b - Second number
   * @returns {number} Product of a and b
   */
  multiply(a, b) {
    return a * b;
  }

  /**
   * Division - Divides a by b
   * @param {number} a - Dividend (first number)
   * @param {number} b - Divisor (second number)
   * @returns {number} Quotient of a divided by b
   * @throws {Error} When attempting to divide by zero
   */
  divide(a, b) {
    if (b === 0) {
      throw new Error('Cannot divide by zero');
    }
    return a / b;
  }

  /**
   * Modulo - Returns the remainder of a divided by b
   * @param {number} a - Dividend (first number)
   * @param {number} b - Divisor (second number)
   * @returns {number} Remainder of a divided by b
   * @throws {Error} When attempting modulo by zero
   */
  modulo(a, b) {
    if (b === 0) {
      throw new Error('Cannot perform modulo by zero');
    }
    return a % b;
  }

  /**
   * Power - Raises base to the exponent
   * @param {number} base - The base number
   * @param {number} exponent - The exponent
   * @returns {number} Base raised to the exponent
   */
  power(base, exponent) {
    return Math.pow(base, exponent);
  }

  /**
   * Square Root - Returns the square root of a number
   * @param {number} n - The number to find the square root of
   * @returns {number} Square root of n
   * @throws {Error} When attempting to find square root of negative number
   */
  squareRoot(n) {
    if (n < 0) {
      throw new Error('Cannot calculate square root of negative number');
    }
    return Math.sqrt(n);
  }
}

/**
 * Parses command-line arguments and performs calculation
 */
function main() {
  const args = process.argv.slice(2);

  if (args.length < 2) {
    console.log('Usage: calculator <operation> <number1> [number2]');
    console.log('');
    console.log('Basic Operations (require 2 numbers):');
    console.log('  calculator add <num1> <num2>');
    console.log('  calculator subtract <num1> <num2>');
    console.log('  calculator multiply <num1> <num2>');
    console.log('  calculator divide <num1> <num2>');
    console.log('  calculator modulo <num1> <num2>');
    console.log('  calculator power <num1> <num2>');
    console.log('');
    console.log('Advanced Operations (require 1 number):');
    console.log('  calculator sqrt <num>');
    console.log('');
    console.log('Examples:');
    console.log('  calculator add 10 5');
    console.log('  calculator modulo 5 2');
    console.log('  calculator power 2 3');
    console.log('  calculator sqrt 16');
    process.exit(1);
  }

  const operation = args[0].toLowerCase();
  
  let result;
  const calc = new Calculator();

  try {
    switch (operation) {
      case 'add':
      case '+':
        if (args.length < 3) throw new Error('Addition requires 2 numbers');
        result = calc.add(parseFloat(args[1]), parseFloat(args[2]));
        console.log(`${args[1]} + ${args[2]} = ${result}`);
        break;
      case 'subtract':
      case '-':
        if (args.length < 3) throw new Error('Subtraction requires 2 numbers');
        result = calc.subtract(parseFloat(args[1]), parseFloat(args[2]));
        console.log(`${args[1]} - ${args[2]} = ${result}`);
        break;
      case 'multiply':
      case '*':
      case 'x':
        if (args.length < 3) throw new Error('Multiplication requires 2 numbers');
        result = calc.multiply(parseFloat(args[1]), parseFloat(args[2]));
        console.log(`${args[1]} * ${args[2]} = ${result}`);
        break;
      case 'divide':
      case '/':
      case '÷':
        if (args.length < 3) throw new Error('Division requires 2 numbers');
        result = calc.divide(parseFloat(args[1]), parseFloat(args[2]));
        console.log(`${args[1]} / ${args[2]} = ${result}`);
        break;
      case 'modulo':
      case '%':
        if (args.length < 3) throw new Error('Modulo requires 2 numbers');
        result = calc.modulo(parseFloat(args[1]), parseFloat(args[2]));
        console.log(`${args[1]} % ${args[2]} = ${result}`);
        break;
      case 'power':
      case '^':
        if (args.length < 3) throw new Error('Power requires 2 numbers');
        result = calc.power(parseFloat(args[1]), parseFloat(args[2]));
        console.log(`${args[1]} ^ ${args[2]} = ${result}`);
        break;
      case 'sqrt':
      case 'squareroot':
      case '√':
        if (args.length < 2) throw new Error('Square root requires 1 number');
        result = calc.squareRoot(parseFloat(args[1]));
        console.log(`√${args[1]} = ${result}`);
        break;
      default:
        console.error(`Error: Unknown operation '${operation}'`);
        console.error('Supported operations: add, subtract, multiply, divide, modulo, power, sqrt');
        process.exit(1);
    }
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = Calculator;

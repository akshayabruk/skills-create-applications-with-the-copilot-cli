#!/usr/bin/env node

/**
 * Node.js CLI Calculator App
 * Supports basic arithmetic operations:
 * - Addition (+)
 * - Subtraction (-)
 * - Multiplication (×)
 * - Division (÷)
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
}

/**
 * Parses command-line arguments and performs calculation
 */
function main() {
  const args = process.argv.slice(2);

  if (args.length < 3) {
    console.log('Usage: calculator <number1> <operation> <number2>');
    console.log('Operations: add, subtract, multiply, divide');
    console.log('Examples:');
    console.log('  calculator 10 add 5');
    console.log('  calculator 20 subtract 8');
    console.log('  calculator 6 multiply 7');
    console.log('  calculator 50 divide 5');
    process.exit(1);
  }

  const num1 = parseFloat(args[0]);
  const operation = args[1].toLowerCase();
  const num2 = parseFloat(args[2]);

  if (isNaN(num1) || isNaN(num2)) {
    console.error('Error: Both inputs must be valid numbers');
    process.exit(1);
  }

  const calc = new Calculator();
  let result;

  try {
    switch (operation) {
      case 'add':
      case '+':
        result = calc.add(num1, num2);
        break;
      case 'subtract':
      case '-':
        result = calc.subtract(num1, num2);
        break;
      case 'multiply':
      case '*':
      case 'x':
        result = calc.multiply(num1, num2);
        break;
      case 'divide':
      case '/':
      case '÷':
        result = calc.divide(num1, num2);
        break;
      default:
        console.error(`Error: Unknown operation '${operation}'`);
        console.error('Supported operations: add, subtract, multiply, divide');
        process.exit(1);
    }

    console.log(`${num1} ${operation} ${num2} = ${result}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = Calculator;

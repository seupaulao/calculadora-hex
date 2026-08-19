import { hexToDecimal, decimalToHex } from '../utils/conversion';
import { normalizeHex } from '../utils/validation';

/**
 * Soma dois números hexadecimais (representados como strings)
 * Exemplos: add("A", "5") -> "F", add("FF", "1") -> "100"
 */
export function add(hex1: string, hex2: string): string {
  try {
    const num1 = hexToDecimal(hex1);
    const num2 = hexToDecimal(hex2);
    const result = num1 + num2;
    return decimalToHex(result);
  } catch {
    throw new Error('Invalid operation');
  }
}

/**
 * Subtrai dois números hexadecimais
 * Exemplos: subtract("A", "5") -> "5", subtract("10", "1") -> "F"
 */
export function subtract(hex1: string, hex2: string): string {
  try {
    const num1 = hexToDecimal(hex1);
    const num2 = hexToDecimal(hex2);
    const result = num1 - num2;
    return decimalToHex(result);
  } catch {
    throw new Error('Invalid operation');
  }
}

/**
 * Multiplica dois números hexadecimais
 * Exemplos: multiply("A", "2") -> "14", multiply("F", "F") -> "E1"
 */
export function multiply(hex1: string, hex2: string): string {
  try {
    const num1 = hexToDecimal(hex1);
    const num2 = hexToDecimal(hex2);
    const result = num1 * num2;
    return decimalToHex(result);
  } catch {
    throw new Error('Invalid operation');
  }
}

/**
 * Divide dois números hexadecimais (divisão inteira)
 * Exemplos: divide("A", "2") -> "5", divide("FF", "3") -> "55"
 */
export function divide(hex1: string, hex2: string): string {
  try {
    const num2 = hexToDecimal(hex2);
    
    if (num2 === 0) {
      throw new Error('Division by zero');
    }
    
    const num1 = hexToDecimal(hex1);
    const result = Math.floor(num1 / num2);
    return decimalToHex(result);
  } catch (error) {
    if (error instanceof Error && error.message === 'Division by zero') {
      throw error;
    }
    throw new Error('Invalid operation');
  }
}

/**
 * Executa uma operação aritmética entre dois números hexadecimais
 */
export function executeOperation(
  operand1: string,
  operator: '+' | '-' | '×' | '÷',
  operand2: string
): string {
  // Normalizar operandos
  const op1 = normalizeHex(operand1);
  const op2 = normalizeHex(operand2);
  
  switch (operator) {
    case '+':
      return add(op1, op2);
    case '-':
      return subtract(op1, op2);
    case '×':
      return multiply(op1, op2);
    case '÷':
      return divide(op1, op2);
    default:
      throw new Error('Unknown operator');
  }
}

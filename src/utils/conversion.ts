/**
 * Converte número hexadecimal (string) para decimal (número)
 * Exemplos: "FF" -> 255, "A" -> 10, "0" -> 0
 */
export function hexToDecimal(hex: string): number {
  if (!hex || hex === '-0') return 0;
  
  const isNegative = hex.startsWith('-');
  const cleanHex = isNegative ? hex.slice(1) : hex;
  
  try {
    const decimal = parseInt(cleanHex, 16);
    if (isNaN(decimal)) throw new Error('Invalid hex');
    return isNegative ? -decimal : decimal;
  } catch {
    throw new Error(`Invalid hexadecimal: ${hex}`);
  }
}

/**
 * Converte número decimal (número) para hexadecimal (string)
 * Exemplos: 255 -> "FF", 10 -> "A", 0 -> "0"
 */
export function decimalToHex(decimal: number): string {
  if (!Number.isInteger(decimal)) {
    throw new Error('Decimal must be an integer');
  }
  
  if (decimal === 0) return '0';
  
  const isNegative = decimal < 0;
  const absDecimal = Math.abs(decimal);
  const hex = absDecimal.toString(16).toUpperCase();
  
  return isNegative ? `-${hex}` : hex;
}

/**
 * Converte número hexadecimal (string) para binário (string)
 * Exemplos: "FF" -> "11111111", "A" -> "1010"
 */
export function hexToBinary(hex: string): string {
  const decimal = hexToDecimal(hex);
  return decimalToBinary(decimal);
}

/**
 * Converte número decimal (número) para binário (string)
 * Exemplos: 255 -> "11111111", 10 -> "1010", 0 -> "0"
 */
export function decimalToBinary(decimal: number): string {
  if (!Number.isInteger(decimal)) {
    throw new Error('Decimal must be an integer');
  }
  
  if (decimal === 0) return '0';
  
  const isNegative = decimal < 0;
  const absDecimal = Math.abs(decimal);
  const binary = absDecimal.toString(2);
  
  return isNegative ? `-${binary}` : binary;
}

/**
 * Converte número binário (string) para decimal (número)
 * Exemplos: "11111111" -> 255, "1010" -> 10
 */
export function binaryToDecimal(binary: string): number {
  if (!binary || binary === '-0') return 0;
  
  const isNegative = binary.startsWith('-');
  const cleanBinary = isNegative ? binary.slice(1) : binary;
  
  try {
    const decimal = parseInt(cleanBinary, 2);
    if (isNaN(decimal)) throw new Error('Invalid binary');
    return isNegative ? -decimal : decimal;
  } catch {
    throw new Error(`Invalid binary: ${binary}`);
  }
}

/**
 * Converte número binário (string) para hexadecimal (string)
 */
export function binaryToHex(binary: string): string {
  const decimal = binaryToDecimal(binary);
  return decimalToHex(decimal);
}

/**
 * Retorna todas as representações do número em diferentes bases
 */
export function getAllRepresentations(hex: string): { hex: string; dec: string; bin: string } {
  try {
    const decimal = hexToDecimal(hex);
    const bin = decimalToBinary(decimal);
    return {
      hex: hex.toUpperCase(),
      dec: decimal.toString(),
      bin
    };
  } catch {
    return { hex: '0', dec: '0', bin: '0' };
  }
}

/**
 * Valida se uma string contém apenas dígitos hexadecimais válidos
 */
export function isValidHexDigit(char: string): boolean {
  const hexDigits = '0123456789ABCDEFabcdef';
  return hexDigits.includes(char);
}

/**
 * Valida se uma string é um número hexadecimal válido
 */
export function isValidHexNumber(hex: string): boolean {
  if (!hex || hex === '' || hex === '-') return false;
  
  const cleanHex = hex.startsWith('-') ? hex.slice(1) : hex;
  
  if (cleanHex === '') return false;
  if (cleanHex === '0') return true;
  
  return /^[0-9A-Fa-f]+$/.test(cleanHex);
}

/**
 * Valida se uma string é um número decimal válido
 */
export function isValidDecimal(dec: string): boolean {
  if (!dec || dec === '' || dec === '-') return false;
  
  const cleanDec = dec.startsWith('-') ? dec.slice(1) : dec;
  
  if (cleanDec === '') return false;
  if (cleanDec === '0') return true;
  
  return /^[0-9]+$/.test(cleanDec);
}

/**
 * Valida se uma string é um número binário válido
 */
export function isValidBinary(bin: string): boolean {
  if (!bin || bin === '' || bin === '-') return false;
  
  const cleanBin = bin.startsWith('-') ? bin.slice(1) : bin;
  
  if (cleanBin === '') return false;
  if (cleanBin === '0') return true;
  
  return /^[01]+$/.test(cleanBin);
}

/**
 * Normaliza um número hexadecimal removendo zeros à esquerda
 */
export function normalizeHex(hex: string): string {
  if (!hex || !isValidHexNumber(hex)) return '0';
  
  const isNegative = hex.startsWith('-');
  const cleanHex = isNegative ? hex.slice(1) : hex;
  
  const normalized = cleanHex.replace(/^0+/, '') || '0';
  
  return isNegative && normalized !== '0' ? `-${normalized}` : normalized;
}

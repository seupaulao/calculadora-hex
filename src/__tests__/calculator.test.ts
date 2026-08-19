import { describe, it, expect } from 'vitest'
import {
  hexToDecimal,
  decimalToHex,
  decimalToBinary,
  binaryToDecimal,
  hexToBinary,
  binaryToHex,
  getAllRepresentations
} from '../utils/conversion'
import { normalizeHex, isValidHexNumber } from '../utils/validation'
import {
  add,
  subtract,
  multiply,
  divide,
  executeOperation
} from '../services/calculator'

describe('Conversion - HEX to DEC', () => {
  it('should convert FF to 255', () => {
    expect(hexToDecimal('FF')).toBe(255)
  })
  
  it('should convert A to 10', () => {
    expect(hexToDecimal('A')).toBe(10)
  })
  
  it('should convert 0 to 0', () => {
    expect(hexToDecimal('0')).toBe(0)
  })
  
  it('should convert 1F to 31', () => {
    expect(hexToDecimal('1F')).toBe(31)
  })
  
  it('should handle negative numbers', () => {
    expect(hexToDecimal('-FF')).toBe(-255)
  })
})

describe('Conversion - DEC to HEX', () => {
  it('should convert 255 to FF', () => {
    expect(decimalToHex(255)).toBe('FF')
  })
  
  it('should convert 10 to A', () => {
    expect(decimalToHex(10)).toBe('A')
  })
  
  it('should convert 0 to 0', () => {
    expect(decimalToHex(0)).toBe('0')
  })
  
  it('should convert 31 to 1F', () => {
    expect(decimalToHex(31)).toBe('1F')
  })
  
  it('should handle negative numbers', () => {
    expect(decimalToHex(-255)).toBe('-FF')
  })
})

describe('Conversion - DEC to BIN', () => {
  it('should convert 255 to 11111111', () => {
    expect(decimalToBinary(255)).toBe('11111111')
  })
  
  it('should convert 10 to 1010', () => {
    expect(decimalToBinary(10)).toBe('1010')
  })
  
  it('should convert 0 to 0', () => {
    expect(decimalToBinary(0)).toBe('0')
  })
  
  it('should handle negative numbers', () => {
    expect(decimalToBinary(-10)).toBe('-1010')
  })
})

describe('Conversion - BIN to DEC', () => {
  it('should convert 11111111 to 255', () => {
    expect(binaryToDecimal('11111111')).toBe(255)
  })
  
  it('should convert 1010 to 10', () => {
    expect(binaryToDecimal('1010')).toBe(10)
  })
  
  it('should convert 0 to 0', () => {
    expect(binaryToDecimal('0')).toBe(0)
  })
})

describe('Conversion - HEX to BIN', () => {
  it('should convert FF to 11111111', () => {
    expect(hexToBinary('FF')).toBe('11111111')
  })
  
  it('should convert A to 1010', () => {
    expect(hexToBinary('A')).toBe('1010')
  })
})

describe('Conversion - BIN to HEX', () => {
  it('should convert 11111111 to FF', () => {
    expect(binaryToHex('11111111')).toBe('FF')
  })
  
  it('should convert 1010 to A', () => {
    expect(binaryToHex('1010')).toBe('A')
  })
})

describe('Addition', () => {
  it('A + 5 should equal F', () => {
    expect(add('A', '5')).toBe('F')
  })
  
  it('FF + 1 should equal 100', () => {
    expect(add('FF', '1')).toBe('100')
  })
  
  it('0 + 0 should equal 0', () => {
    expect(add('0', '0')).toBe('0')
  })
})

describe('Subtraction', () => {
  it('A - 5 should equal 5', () => {
    expect(subtract('A', '5')).toBe('5')
  })
  
  it('10 - 1 should equal F', () => {
    expect(subtract('10', '1')).toBe('F')
  })
  
  it('5 - A should equal -5', () => {
    expect(subtract('5', 'A')).toBe('-5')
  })
})

describe('Multiplication', () => {
  it('A × 2 should equal 14', () => {
    expect(multiply('A', '2')).toBe('14')
  })
  
  it('F × F should equal E1', () => {
    expect(multiply('F', 'F')).toBe('E1')
  })
})

describe('Division', () => {
  it('A / 2 should equal 5', () => {
    expect(divide('A', '2')).toBe('5')
  })
  
  it('FF / 3 should equal 55', () => {
    expect(divide('FF', '3')).toBe('55')
  })
  
  it('5 / 2 should equal 2 (integer division)', () => {
    expect(divide('5', '2')).toBe('2')
  })
  
  it('should throw error on division by zero', () => {
    expect(() => divide('A', '0')).toThrow('Division by zero')
  })
})

describe('Validation', () => {
  it('should validate hex numbers', () => {
    expect(isValidHexNumber('FF')).toBe(true)
    expect(isValidHexNumber('A')).toBe(true)
    expect(isValidHexNumber('0')).toBe(true)
    expect(isValidHexNumber('XYZ')).toBe(false)
    expect(isValidHexNumber('')).toBe(false)
  })
  
  it('should normalize hex numbers', () => {
    expect(normalizeHex('00F')).toBe('F')
    expect(normalizeHex('0')).toBe('0')
    expect(normalizeHex('-00F')).toBe('-F')
  })
})

describe('GetAllRepresentations', () => {
  it('should convert FF to all bases', () => {
    const result = getAllRepresentations('FF')
    expect(result.hex).toBe('FF')
    expect(result.dec).toBe('255')
    expect(result.bin).toBe('11111111')
  })
  
  it('should convert 2A to all bases', () => {
    const result = getAllRepresentations('2A')
    expect(result.hex).toBe('2A')
    expect(result.dec).toBe('42')
    expect(result.bin).toBe('101010')
  })
})

describe('ExecuteOperation', () => {
  it('should execute addition', () => {
    expect(executeOperation('A', '+', '5')).toBe('F')
  })
  
  it('should execute subtraction', () => {
    expect(executeOperation('10', '-', '1')).toBe('F')
  })
  
  it('should execute multiplication', () => {
    expect(executeOperation('A', '×', '2')).toBe('14')
  })
  
  it('should execute division', () => {
    expect(executeOperation('A', '÷', '2')).toBe('5')
  })
})

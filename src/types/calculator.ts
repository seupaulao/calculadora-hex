export type CalculatorBase = 16 | 10 | 2;
export type Operator = '+' | '-' | '×' | '÷';

export interface CalculatorState {
  currentValue: string;
  previousValue: string | null;
  operator: Operator | null;
  displayBase: CalculatorBase;
  error: string | null;
  isNewNumber: boolean;
}

export interface ConversionResult {
  hex: string;
  dec: string;
  bin: string;
}

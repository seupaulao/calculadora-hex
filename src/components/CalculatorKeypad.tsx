import React from 'react'
import CalculatorButton from './CalculatorButton'
import OperatorButton from './OperatorButton'
import '../theme/keypad.css'

interface CalculatorKeypadProps {
  onDigit: (digit: string) => void;
  onOperator: (op: '+' | '-' | '×' | '÷') => void;
  onEquals: () => void;
  onBackspace: () => void;
  onClear: () => void;
}

const CalculatorKeypad: React.FC<CalculatorKeypadProps> = ({
  onDigit,
  onOperator,
  onEquals,
  onBackspace,
  onClear
}) => {
  return (
    <div className="calculator-keypad">
      <div className="keypad-grid">
        {/* Linha 1: A B C ÷ */}
        <CalculatorButton label="A" onClick={() => onDigit('A')} ariaLabel="A" />
        <CalculatorButton label="B" onClick={() => onDigit('B')} ariaLabel="B" />
        <CalculatorButton label="C" onClick={() => onDigit('C')} ariaLabel="C" />
        <OperatorButton label="÷" onClick={() => onOperator('÷')} ariaLabel="Dividir" />
        
        {/* Linha 2: D E F × */}
        <CalculatorButton label="D" onClick={() => onDigit('D')} ariaLabel="D" />
        <CalculatorButton label="E" onClick={() => onDigit('E')} ariaLabel="E" />
        <CalculatorButton label="F" onClick={() => onDigit('F')} ariaLabel="F" />
        <OperatorButton label="×" onClick={() => onOperator('×')} ariaLabel="Multiplicar" />
        
        {/* Linha 3: 7 8 9 − */}
        <CalculatorButton label="7" onClick={() => onDigit('7')} ariaLabel="7" />
        <CalculatorButton label="8" onClick={() => onDigit('8')} ariaLabel="8" />
        <CalculatorButton label="9" onClick={() => onDigit('9')} ariaLabel="9" />
        <OperatorButton label="−" onClick={() => onOperator('-')} ariaLabel="Subtrair" />
        
        {/* Linha 4: 4 5 6 + */}
        <CalculatorButton label="4" onClick={() => onDigit('4')} ariaLabel="4" />
        <CalculatorButton label="5" onClick={() => onDigit('5')} ariaLabel="5" />
        <CalculatorButton label="6" onClick={() => onDigit('6')} ariaLabel="6" />
        <OperatorButton label="+" onClick={() => onOperator('+')} ariaLabel="Somar" />
        
        {/* Linha 5: 1 2 3 = */}
        <CalculatorButton label="1" onClick={() => onDigit('1')} ariaLabel="1" />
        <CalculatorButton label="2" onClick={() => onDigit('2')} ariaLabel="2" />
        <CalculatorButton label="3" onClick={() => onDigit('3')} ariaLabel="3" />
        <OperatorButton label="=" onClick={onEquals} ariaLabel="Igual" />
        
        {/* Linha 6: 0 ⌫ AC (span 2 colunas) */}
        <CalculatorButton label="0" onClick={() => onDigit('0')} ariaLabel="0" />
        <OperatorButton label="⌫" onClick={onBackspace} ariaLabel="Apagar" />
        <button
          className="calc-button operator-button clear-button"
          onClick={onClear}
          aria-label="Limpar"
          style={{ gridColumn: 'span 2' }}
        >
          AC
        </button>
      </div>
    </div>
  )
}

export default CalculatorKeypad

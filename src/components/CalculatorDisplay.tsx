import React from 'react'
import { getAllRepresentations } from '../utils/conversion'
import { normalizeHex } from '../utils/validation'
import '../theme/display.css'

interface CalculatorDisplayProps {
  currentValue: string;
  displayBase: 16 | 10 | 2;
  error?: string | null;
}

const CalculatorDisplay: React.FC<CalculatorDisplayProps> = ({
  currentValue,
  displayBase,
  error
}) => {
  if (error) {
    return (
      <div className="calculator-display error">
        <div className="display-row">
          <div className="error-message">{error}</div>
        </div>
      </div>
    )
  }
  
  const normalized = normalizeHex(currentValue);
  const representations = getAllRepresentations(normalized);
  
  return (
    <div className="calculator-display">
      <div className={`display-row main-display ${displayBase === 16 ? 'active' : ''}`}>
        <div className="display-label">HEX</div>
        <div className="display-value hex-value">{representations.hex}</div>
      </div>
      
      <div className={`display-row secondary-display ${displayBase === 10 ? 'active' : ''}`}>
        <div className="display-label">DEC</div>
        <div className="display-value">{representations.dec}</div>
      </div>
      
      <div className={`display-row secondary-display ${displayBase === 2 ? 'active' : ''}`}>
        <div className="display-label">BIN</div>
        <div className="display-value">{representations.bin}</div>
      </div>
    </div>
  )
}

export default CalculatorDisplay

import React from 'react'
import '../theme/conversion.css'

interface ConversionButtonsProps {
  currentBase: 16 | 10 | 2;
  onBaseChange: (base: 16 | 10 | 2) => void;
}

const ConversionButtons: React.FC<ConversionButtonsProps> = ({
  currentBase,
  onBaseChange
}) => {
  return (
    <div className="conversion-buttons">
      <button
        className={`conversion-button ${currentBase === 16 ? 'active' : ''}`}
        onClick={() => onBaseChange(16)}
        aria-label="Converter para hexadecimal"
      >
        HEX
      </button>
      <button
        className={`conversion-button ${currentBase === 10 ? 'active' : ''}`}
        onClick={() => onBaseChange(10)}
        aria-label="Converter para decimal"
      >
        DEC
      </button>
      <button
        className={`conversion-button ${currentBase === 2 ? 'active' : ''}`}
        onClick={() => onBaseChange(2)}
        aria-label="Converter para binário"
      >
        BIN
      </button>
    </div>
  )
}

export default ConversionButtons

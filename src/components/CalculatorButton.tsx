import React from 'react'
import '../theme/buttons.css'

interface CalculatorButtonProps {
  label: string;
  onClick: () => void;
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
}

const CalculatorButton: React.FC<CalculatorButtonProps> = ({
  label,
  onClick,
  className = '',
  ariaLabel,
  disabled = false
}) => {
  return (
    <button
      className={`calc-button numeric-button ${className}`}
      onClick={onClick}
      aria-label={ariaLabel || label}
      disabled={disabled}
    >
      {label}
    </button>
  )
}

export default CalculatorButton

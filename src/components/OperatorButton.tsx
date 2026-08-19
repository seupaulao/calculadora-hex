import React from 'react'
import '../theme/buttons.css'

interface OperatorButtonProps {
  label: string;
  onClick: () => void;
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
}

const OperatorButton: React.FC<OperatorButtonProps> = ({
  label,
  onClick,
  className = '',
  ariaLabel,
  disabled = false
}) => {
  return (
    <button
      className={`calc-button operator-button ${className}`}
      onClick={onClick}
      aria-label={ariaLabel || label}
      disabled={disabled}
    >
      {label}
    </button>
  )
}

export default OperatorButton

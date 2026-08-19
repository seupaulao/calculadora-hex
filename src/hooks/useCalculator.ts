import { useState, useCallback } from 'react'
import { CalculatorState, CalculatorBase, Operator } from '../types/calculator'
import { isValidHexDigit, normalizeHex } from '../utils/validation'
import { executeOperation } from '../services/calculator'
import { getAllRepresentations } from '../utils/conversion'

const initialState: CalculatorState = {
  currentValue: '0',
  previousValue: null,
  operator: null,
  displayBase: 16,
  error: null,
  isNewNumber: true
}

export function useCalculator() {
  const [state, setState] = useState<CalculatorState>(initialState)
  
  const addDigit = useCallback((digit: string) => {
    setState(prevState => {
      if (prevState.error) return prevState;
      
      const cleanDigit = digit.toUpperCase();
      
      if (!isValidHexDigit(cleanDigit)) return prevState;
      
      const currentValue = prevState.isNewNumber ? '0' : prevState.currentValue;
      
      let newValue: string;
      
      if (currentValue === '0' && cleanDigit !== '0') {
        newValue = cleanDigit;
      } else if (currentValue === '0' && cleanDigit === '0') {
        newValue = '0';
      } else {
        newValue = currentValue + cleanDigit;
      }
      
      return {
        ...prevState,
        currentValue: newValue,
        isNewNumber: false
      };
    });
  }, [])
  
  const handleOperator = useCallback((op: Operator) => {
    setState(prevState => {
      if (prevState.error) return prevState;
      
      // Se já tem um operador pendente, executa primeiro
      if (prevState.operator && prevState.previousValue && !prevState.isNewNumber) {
        try {
          const result = executeOperation(
            normalizeHex(prevState.previousValue),
            prevState.operator,
            normalizeHex(prevState.currentValue)
          );
          
          return {
            ...prevState,
            previousValue: result,
            currentValue: result,
            operator: op,
            isNewNumber: true,
            error: null
          };
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Calculation error';
          return {
            ...prevState,
            error: message
          };
        }
      }
      
      return {
        ...prevState,
        previousValue: prevState.currentValue,
        operator: op,
        isNewNumber: true,
        error: null
      };
    });
  }, [])
  
  const handleEquals = useCallback(() => {
    setState(prevState => {
      if (prevState.error || !prevState.operator || !prevState.previousValue) {
        return prevState;
      }
      
      try {
        const result = executeOperation(
          normalizeHex(prevState.previousValue),
          prevState.operator,
          normalizeHex(prevState.currentValue)
        );
        
        return {
          ...prevState,
          currentValue: result,
          previousValue: null,
          operator: null,
          isNewNumber: true,
          error: null
        };
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Calculation error';
        return {
          ...prevState,
          error: message
        };
      }
    });
  }, [])
  
  const handleBackspace = useCallback(() => {
    setState(prevState => {
      if (prevState.error || prevState.isNewNumber) return prevState;
      
      const currentValue = prevState.currentValue;
      
      if (currentValue.length === 1) {
        return {
          ...prevState,
          currentValue: '0',
          isNewNumber: true
        };
      }
      
      if (currentValue === '-0') {
        return {
          ...prevState,
          currentValue: '0',
          isNewNumber: true
        };
      }
      
      const newValue = currentValue.slice(0, -1);
      
      return {
        ...prevState,
        currentValue: newValue || '0'
      };
    });
  }, [])
  
  const handleClear = useCallback(() => {
    setState(initialState);
  }, [])
  
  const setDisplayBase = useCallback((base: CalculatorBase) => {
    setState(prevState => ({
      ...prevState,
      displayBase: base
    }));
  }, [])
  
  const getCurrentDisplay = useCallback(() => {
    if (state.error) return state.error;
    
    const normalized = normalizeHex(state.currentValue);
    const representations = getAllRepresentations(normalized);
    
    switch (state.displayBase) {
      case 16:
        return representations.hex;
      case 10:
        return representations.dec;
      case 2:
        return representations.bin;
      default:
        return representations.hex;
    }
  }, [state.currentValue, state.displayBase, state.error])
  
  return {
    state,
    addDigit,
    handleOperator,
    handleEquals,
    handleBackspace,
    handleClear,
    setDisplayBase,
    getCurrentDisplay
  };
}

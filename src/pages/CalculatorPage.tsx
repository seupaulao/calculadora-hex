import React from 'react'
import { IonContent, IonPage } from '@ionic/react'
import { useCalculator } from '../hooks/useCalculator'
import CalculatorDisplay from '../components/CalculatorDisplay'
import CalculatorKeypad from '../components/CalculatorKeypad'
import '../theme/page.css'

const CalculatorPage: React.FC = () => {
  const {
    state,
    addDigit,
    handleOperator,
    handleEquals,
    handleBackspace,
    handleClear
  } = useCalculator()
  
  return (
    <IonPage>
      <IonContent className="ion-padding calculator-page">
        <div className="calculator-container">
          <div className="calculator-header">
            <h1>HEX CALCULATOR</h1>
          </div>
          
          <CalculatorDisplay
            currentValue={state.currentValue}
            displayBase={state.displayBase}
            error={state.error}
          />
          
          <CalculatorKeypad
            onDigit={addDigit}
            onOperator={handleOperator}
            onEquals={handleEquals}
            onBackspace={handleBackspace}
            onClear={handleClear}
          />
        </div>
      </IonContent>
    </IonPage>
  )
}

export default CalculatorPage

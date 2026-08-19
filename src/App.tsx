import React from 'react'
import { IonApp } from '@ionic/react'
import '@ionic/react/css/core.css'
import '@ionic/react/css/normalize.css'
import '@ionic/react/css/structure.css'
import '@ionic/react/css/typography.css'
import './theme/calculator.css'
import CalculatorPage from './pages/CalculatorPage'

const App: React.FC = () => {
  return (
    <IonApp>
      <CalculatorPage />
    </IonApp>
  )
}

export default App

import { useState, useEffect } from 'react'
import GoalSelector from './components/GoalSelector'
import PatternSelector from './components/PatternSelector'
import BreathingExercise from './components/BreathingExercise'
import SessionComplete from './components/SessionComplete'
import { usePatternAPI } from './hooks/usePatternAPI'

function App() {
  const [currentScreen, setCurrentScreen] = useState('goal-selection')
  const [selectedGoal, setSelectedGoal] = useState(null)
  const [selectedPattern, setSelectedPattern] = useState(null)
  const [sessionStartTime, setSessionStartTime] = useState(null)
  
  const { generatePattern } = usePatternAPI()

  const handleGoalSelect = async (goal) => {
    setSelectedGoal(goal)
    setCurrentScreen('pattern-selection')
  }

  const handlePatternSelect = async (pattern) => {
    try {
      const patternData = await generatePattern(pattern.id)
      setSelectedPattern(patternData)
      setSessionStartTime(Date.now())
      setCurrentScreen('breathing-exercise')
    } catch (error) {
      console.error('Failed to generate pattern:', error)
    }
  }

  const handleSessionComplete = () => {
    setCurrentScreen('session-complete')
  }

  const handleTryAnother = () => {
    setCurrentScreen('pattern-selection')
  }

  const handleRepeat = () => {
    setSessionStartTime(Date.now())
    setCurrentScreen('breathing-exercise')
  }

  const handleNewSession = () => {
    setSelectedGoal(null)
    setSelectedPattern(null)
    setSessionStartTime(null)
    setCurrentScreen('goal-selection')
  }

  const handleBack = () => {
    if (currentScreen === 'pattern-selection') {
      setCurrentScreen('goal-selection')
    } else if (currentScreen === 'breathing-exercise') {
      setCurrentScreen('pattern-selection')
    }
  }

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.code === 'Escape') {
        event.preventDefault()
        handleBack()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [currentScreen])

  const getBackgroundGradient = (goal) => {
    const gradients = {
      focus: 'from-focus-50 to-focus-100',
      energy: 'from-energy-50 to-energy-100',
      relaxation: 'from-relaxation-50 to-relaxation-100',
      sleep: 'from-sleep-50 to-sleep-100',
      balance: 'from-balance-50 to-balance-100',
    }
    return gradients[goal] || 'from-blue-50 to-indigo-100'
  }

  const currentGoal = selectedGoal || 'focus'
  const backgroundClass = currentScreen === 'goal-selection' 
    ? 'from-blue-50 to-indigo-100'
    : getBackgroundGradient(currentGoal)

  return (
    <div className={`min-h-screen bg-gradient-to-br ${backgroundClass}`}>
      <div className="container mx-auto px-4 py-8">
        <main>
          {currentScreen === 'goal-selection' && (
            <GoalSelector onGoalSelect={handleGoalSelect} />
          )}
          
          {currentScreen === 'pattern-selection' && (
            <PatternSelector
              goal={selectedGoal}
              onPatternSelect={handlePatternSelect}
              onBack={handleBack}
            />
          )}
          
          {currentScreen === 'breathing-exercise' && selectedPattern && (
            <BreathingExercise
              pattern={selectedPattern}
              goal={selectedGoal}
              onComplete={handleSessionComplete}
              onBack={handleBack}
            />
          )}
          
          {currentScreen === 'session-complete' && selectedPattern && (
            <SessionComplete
              pattern={selectedPattern.pattern}
              totalTime={sessionStartTime ? Math.floor((Date.now() - sessionStartTime) / 1000) : null}
              onTryAnother={handleTryAnother}
              onRepeat={handleRepeat}
              onNewSession={handleNewSession}
            />
          )}
        </main>
      </div>
    </div>
  )
}

export default App

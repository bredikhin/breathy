import { useState, useEffect } from 'react'
import BreathingCircle from './BreathingCircle'
import { useBreathingTimer } from '../hooks/useBreathingTimer'

const BreathingExercise = ({ pattern, goal, onComplete, onBack }) => {
  const [isActive, setIsActive] = useState(false)
  const [showInfo, setShowInfo] = useState(false)
  
  const {
    phase,
    timeLeft,
    currentCycle,
    totalCycles,
    isPaused,
    isComplete,
    progress,
    phaseName,
    startTimer,
    pauseTimer,
    resumeTimer,
    resetTimer,
  } = useBreathingTimer(pattern.pattern, isActive)

  // Auto-complete when all cycles are done
  useEffect(() => {
    if (isComplete) {
      setIsActive(false)
      setTimeout(() => onComplete(), 1000)
    }
  }, [isComplete, onComplete])

  const handleStart = () => {
    if (isPaused) {
      resumeTimer()
    } else {
      startTimer()
    }
    setIsActive(true)
  }

  const handlePause = () => {
    pauseTimer()
    setIsActive(false)
  }

  const handleReset = () => {
    resetTimer()
    setIsActive(false)
  }

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.code === 'Space') {
        event.preventDefault()
        if (isActive) {
          handlePause()
        } else {
          handleStart()
        }
      } else if (event.code === 'KeyR') {
        event.preventDefault()
        handleReset()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [isActive, handleStart, handlePause, handleReset])

  const getGoalColor = (goal) => {
    const colors = {
      focus: 'focus',
      energy: 'energy',
      relaxation: 'relaxation',
      sleep: 'sleep',
      balance: 'balance'
    }
    return colors[goal] || 'focus'
  }

  const goalColor = getGoalColor(goal)

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          ← Back
        </button>
        
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800">{pattern.pattern.name}</h1>
          <button
            onClick={() => {
              console.log('Show info clicked, current state:', showInfo)
              setShowInfo(!showInfo)
            }}
            className="text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 px-2 py-1 rounded transition-colors"
          >
            {showInfo ? 'Hide' : 'Show'} Info
          </button>
        </div>
        
        <div className="w-8"></div> {/* Spacer */}
      </div>

      {/* Pattern Info */}
      {showInfo && (
        <div className="bg-gray-50 rounded-lg p-4 mb-8">
          <h3 className="font-semibold mb-2">About this pattern:</h3>
          <p className="text-sm text-gray-700 mb-2">{pattern.explanation || 'No explanation available'}</p>
          <div className="text-xs text-gray-600">
            <p><strong>Safety:</strong> {pattern.safety_notes || 'No safety notes available'}</p>
            <div className="mt-2">
              <strong>Tips:</strong>
              <ul className="list-disc list-inside mt-1">
                {pattern.tips && pattern.tips.length > 0 ? (
                  pattern.tips.map((tip, index) => (
                    <li key={index}>{tip}</li>
                  ))
                ) : (
                  <li>No tips available</li>
                )}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Breathing Circle */}
      <BreathingCircle
        phase={phase}
        timeLeft={timeLeft}
        phaseName={phaseName}
        goal={goal}
      />

      {/* Progress */}
      <div className="text-center mb-8">
        <div className="text-lg font-semibold text-gray-700 mb-2">
          Cycle {currentCycle} of {totalCycles}
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
          <div
            className={`bg-${goalColor}-500 h-2 rounded-full transition-all duration-300`}
            style={{ width: `${progress * 100}%` }}
          ></div>
        </div>
        <div className="flex justify-center space-x-2">
          {Array.from({ length: totalCycles }, (_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full ${
                i < currentCycle - 1 ? `bg-${goalColor}-500` : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="flex justify-center space-x-4">
        {!isActive ? (
          <button
            onClick={handleStart}
            aria-label={isPaused ? 'Resume breathing session' : 'Start breathing session'}
            className={`px-8 py-3 bg-${goalColor}-500 text-white rounded-lg font-semibold hover:bg-${goalColor}-600 transition-colors focus:outline-none focus:ring-2 focus:ring-${goalColor}-300 focus:ring-offset-2`}
          >
            {isPaused ? 'Resume' : 'Start'}
          </button>
        ) : (
          <button
            onClick={handlePause}
            aria-label="Pause breathing session"
            className="px-8 py-3 bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600 transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:ring-offset-2"
          >
            Pause
          </button>
        )}
        
        <button
          onClick={handleReset}
          aria-label="Reset breathing session to beginning"
          className="px-6 py-3 bg-gray-500 text-white rounded-lg font-semibold hover:bg-gray-600 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2"
        >
          Reset
        </button>
      </div>

      {/* Keyboard shortcuts hint */}
      <div className="text-center mt-6 text-xs text-gray-500">
        <p>Press <kbd className="px-1 py-0.5 bg-gray-200 rounded">Space</kbd> to pause/resume</p>
        <p>Press <kbd className="px-1 py-0.5 bg-gray-200 rounded">R</kbd> to reset</p>
      </div>
    </div>
  )
}

export default BreathingExercise

import { useState, useEffect } from 'react'
import { usePatternAPI } from '../hooks/usePatternAPI'

const PatternSelector = ({ goal, onPatternSelect, onBack }) => {
  const { fetchPatterns, loading, error } = usePatternAPI()
  const [patterns, setPatterns] = useState([])

  useEffect(() => {
    const loadPatterns = async () => {
      try {
        const patternsData = await fetchPatterns(goal)
        setPatterns(patternsData)
      } catch (err) {
        console.error('Failed to load patterns:', err)
      }
    }

    loadPatterns()
  }, [goal, fetchPatterns])

  const getGoalColorClasses = (goal) => {
    const colorClasses = {
      focus: 'bg-blue-50 text-blue-700 border-blue-200 hover:border-blue-400',
      energy: 'bg-orange-50 text-orange-700 border-orange-200 hover:border-orange-400',
      relaxation: 'bg-green-50 text-green-700 border-green-200 hover:border-green-400',
      sleep: 'bg-purple-50 text-purple-700 border-purple-200 hover:border-purple-400',
      balance: 'bg-teal-50 text-teal-700 border-teal-200 hover:border-teal-400'
    }
    return colorClasses[goal] || colorClasses.focus
  }

  const getDifficultyColor = (difficulty) => {
    const colors = {
      beginner: 'green',
      intermediate: 'yellow',
      advanced: 'red'
    }
    return colors[difficulty] || 'gray'
  }

  const formatDuration = (totalDuration) => {
    const minutes = Math.floor(totalDuration / 60)
    const seconds = totalDuration % 60
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-current mx-auto mb-4"></div>
        <p className="text-lg">Loading breathing patterns...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto text-center">
        <div className="text-red-600 mb-4">
          <div className="text-4xl mb-2">⚠️</div>
          <p className="text-lg">Failed to load patterns</p>
          <p className="text-sm text-gray-600">{error}</p>
        </div>
        <button
          onClick={onBack}
          className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
        >
          Go Back
        </button>
      </div>
    )
  }

  const goalColorClasses = getGoalColorClasses(goal)

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center mb-8">
        <button
          onClick={onBack}
          className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          ← Back
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Choose your breathing pattern
          </h1>
          <p className="text-gray-600 capitalize">
            {goal} • {patterns.length} patterns available
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {patterns.map((pattern) => (
          <div
            key={pattern.id}
            onClick={() => onPatternSelect(pattern)}
            className={`pattern-card ${goalColorClasses} hover:shadow-md cursor-pointer transition-all duration-200`}
          >
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-lg font-semibold">{pattern.name}</h3>
              <span className={`px-2 py-1 text-xs rounded-full bg-${getDifficultyColor(pattern.difficulty)}-100 text-${getDifficultyColor(pattern.difficulty)}-800`}>
                {pattern.difficulty}
              </span>
            </div>
            
            <p className="text-sm text-gray-600 mb-4">
              {pattern.description}
            </p>
            
            <div className="flex justify-between text-sm text-gray-500 mb-4">
              <span>⏱️ {formatDuration(pattern.total_duration)}</span>
              <span>🫁 {pattern.breathing_rate} breaths/min</span>
            </div>
            
            <div className="text-xs text-gray-500 mb-3">
              Pattern: {pattern.inhale}-{pattern.inhale_hold}-{pattern.exhale}-{pattern.exhale_hold}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PatternSelector

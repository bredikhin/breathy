const SessionComplete = ({ pattern, totalTime, onTryAnother, onRepeat, onNewSession }) => {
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

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  const goalColor = getGoalColor(pattern.goal || 'focus')

  return (
    <div className="max-w-2xl mx-auto text-center">
      {/* Celebration */}
      <div className="mb-8">
        <div className="text-6xl mb-4">🎉</div>
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Session Complete!
        </h1>
        <p className="text-lg text-gray-600">
          Great job completing your breathing practice
        </p>
      </div>

      {/* Stats */}
      <div className="bg-gray-50 rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Session Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-gray-800">{pattern.name}</div>
            <div className="text-sm text-gray-600">Pattern</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-800">{pattern.cycles}</div>
            <div className="text-sm text-gray-600">Cycles</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-gray-800">
              {formatDuration(totalTime || pattern.total_duration)}
            </div>
            <div className="text-sm text-gray-600">Duration</div>
          </div>
        </div>
      </div>

      {/* Encouragement */}
      <div className="mb-8">
        <p className="text-lg text-gray-700 mb-4">
          {pattern.goal === 'focus' && "Your mind should feel clearer and more focused now."}
          {pattern.goal === 'energy' && "You should feel energized and ready to take on the day."}
          {pattern.goal === 'relaxation' && "Your body should feel more relaxed and at ease."}
          {pattern.goal === 'sleep' && "You should feel calm and ready for restful sleep."}
          {pattern.goal === 'balance' && "You should feel centered and grounded."}
        </p>
        <p className="text-sm text-gray-600">
          Regular practice can help you develop better breathing habits and improve your overall wellbeing.
        </p>
      </div>

      {/* Actions */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onRepeat}
            className={`px-6 py-3 bg-${goalColor}-500 text-white rounded-lg font-semibold hover:bg-${goalColor}-600 transition-colors`}
          >
            Repeat Session
          </button>
          <button
            onClick={onTryAnother}
            className="px-6 py-3 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition-colors"
          >
            Try Another Pattern
          </button>
        </div>
        
        <button
          onClick={onNewSession}
          className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          Start New Session
        </button>
      </div>

      {/* Tips */}
      <div className="mt-8 text-left bg-blue-50 rounded-lg p-4">
        <h3 className="font-semibold text-blue-800 mb-2">💡 Practice Tips</h3>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Practice at the same time each day for best results</li>
          <li>• Start with shorter sessions and gradually increase duration</li>
          <li>• Find a quiet, comfortable space free from distractions</li>
          <li>• Listen to your body and adjust the pace as needed</li>
        </ul>
      </div>
    </div>
  )
}

export default SessionComplete

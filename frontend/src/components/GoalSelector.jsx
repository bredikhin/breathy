const GoalSelector = ({ onGoalSelect }) => {
  const goals = [
    {
      id: 'focus',
      name: 'Focus',
      description: 'Enhance mental clarity and concentration',
      icon: '🧘',
      color: 'focus',
      enabled: true
    },
    {
      id: 'energy',
      name: 'Energy', 
      description: 'Increase alertness and activation',
      icon: '⚡',
      color: 'energy',
      enabled: true
    },
    {
      id: 'relaxation',
      name: 'Relaxation',
      description: 'Calm your nervous system',
      icon: '😌',
      color: 'relaxation',
      enabled: true
    },
    {
      id: 'sleep',
      name: 'Sleep',
      description: 'Prepare for restful sleep',
      icon: '🌙',
      color: 'sleep',
      enabled: true
    },
    {
      id: 'balance',
      name: 'Balance',
      description: 'Find your center and grounding',
      icon: '⚖️',
      color: 'balance',
      enabled: true
    }
  ]

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Breathwork Pattern Generator
        </h1>
        <p className="text-lg text-gray-600">
          What would you like to achieve?
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {goals.map((goal) => (
          <div
            key={goal.id}
            onClick={() => goal.enabled && onGoalSelect(goal.id)}
            onKeyDown={(e) => {
              if (goal.enabled && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault()
                onGoalSelect(goal.id)
              }
            }}
            tabIndex={goal.enabled ? 0 : -1}
            role="button"
            aria-label={`Select ${goal.name} goal: ${goal.description}`}
            aria-disabled={!goal.enabled}
            className={`goal-card bg-${goal.color}-50 text-${goal.color}-700 border-${goal.color}-200 ${
              goal.enabled 
                ? 'hover:border-current hover:shadow-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-current focus:ring-offset-2' 
                : 'opacity-50 cursor-not-allowed'
            }`}
          >
            <div className="text-center">
              <div className="text-4xl mb-4">{goal.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{goal.name}</h3>
              <p className="text-sm">{goal.description}</p>
              {!goal.enabled && (
                <p className="text-xs mt-2 text-gray-500">Coming Soon</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default GoalSelector

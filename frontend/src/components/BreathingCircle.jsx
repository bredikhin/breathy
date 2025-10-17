import { useEffect, useRef } from 'react'

const BreathingCircle = ({ phase, timeLeft, phaseName, goal = 'focus' }) => {
  const circleRef = useRef(null)

  // Get color scheme based on goal
  const getGoalColors = (goal) => {
    const colorSchemes = {
      energy: 'from-energy-400 to-energy-600',
      relaxation: 'from-relaxation-400 to-relaxation-600', 
      sleep: 'from-sleep-400 to-sleep-600',
      focus: 'from-focus-400 to-focus-600',
      balance: 'from-balance-400 to-balance-600',
    }
    return colorSchemes[goal] || 'from-focus-400 to-focus-600'
  }

  // Get animation class based on phase
  const getAnimationClass = (phase) => {
    switch (phase) {
      case 'inhale':
        return 'animate-breathe-in'
      case 'exhale':
        return 'animate-breathe-out'
      case 'inhaleHold':
        return 'animate-breathe-hold-inhale'
      case 'exhaleHold':
        return 'animate-breathe-hold-exhale'
      default:
        return ''
    }
  }

  // Update circle animation when phase changes
  useEffect(() => {
    const circle = circleRef.current
    if (!circle) return

    // Remove all animation classes
    circle.classList.remove('animate-breathe-in', 'animate-breathe-out', 'animate-breathe-hold-inhale', 'animate-breathe-hold-exhale')
    
    // Add new animation class
    const animationClass = getAnimationClass(phase)
    if (animationClass) {
      circle.classList.add(animationClass)
    }
  }, [phase])

  return (
    <div className="flex flex-col items-center justify-center min-h-96">
      <div
        ref={circleRef}
        className={`breathing-circle bg-gradient-to-br ${getGoalColors(goal)} shadow-2xl relative overflow-hidden`}
        style={{
          width: '16rem',
          height: '16rem',
        }}
        role="img"
        aria-label={`Breathing guide: ${phaseName} for ${timeLeft} seconds`}
        aria-live="polite"
        aria-atomic="true"
      >
        {/* High contrast inner background */}
        <div className="absolute inset-4 rounded-full bg-black/40 backdrop-blur-sm"></div>
        
        {/* Central content with high contrast styling */}
        <div className="relative z-10 text-center text-white">
          <div 
            className="text-6xl font-black mb-2"
            aria-label={`${timeLeft} seconds remaining`}
            style={{ 
              textShadow: '2px 2px 4px rgba(0,0,0,0.8), 0 0 20px rgba(255,255,255,0.9)',
              color: '#ffffff'
            }}
          >
            {timeLeft}
          </div>
          <div 
            className="text-xl font-bold"
            aria-label={`Current phase: ${phaseName}`}
            style={{ 
              textShadow: '1px 1px 2px rgba(0,0,0,0.8), 0 0 10px rgba(255,255,255,0.7)',
              color: '#ffffff'
            }}
          >
            {phaseName}
          </div>
        </div>
        
        {/* High contrast breathing pulse indicator */}
        <div className="absolute inset-0 rounded-full border-4 border-white/60 animate-pulse"></div>
      </div>
    </div>
  )
}

export default BreathingCircle

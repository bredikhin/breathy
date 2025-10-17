import { useState, useEffect, useRef, useCallback } from 'react'

export const useBreathingTimer = (pattern, isActive = false) => {
  const [phase, setPhase] = useState('inhale')
  const [timeLeft, setTimeLeft] = useState(pattern?.inhale || 0)
  const [currentCycle, setCurrentCycle] = useState(1)
  const [isPaused, setIsPaused] = useState(false)
  
  const startTimeRef = useRef(null)
  const rafIdRef = useRef(null)
  const phaseStartTimeRef = useRef(0)
  const totalElapsedRef = useRef(0)

  // Calculate phase durations
  const phaseDurations = {
    inhale: pattern?.inhale || 0,
    inhaleHold: pattern?.inhale_hold || 0,
    exhale: pattern?.exhale || 0,
    exhaleHold: pattern?.exhale_hold || 0,
  }

  // Calculate total cycle duration
  const cycleDuration = Object.values(phaseDurations).reduce((sum, duration) => sum + duration, 0)

  const phases = ['inhale', 'inhaleHold', 'exhale', 'exhaleHold']
  const phaseNames = {
    inhale: 'Inhale',
    inhaleHold: 'Hold',
    exhale: 'Exhale', 
    exhaleHold: 'Hold'
  }

  const resetTimer = useCallback(() => {
    setPhase('inhale')
    setTimeLeft(phaseDurations.inhale)
    setCurrentCycle(1)
    setIsPaused(false)
    totalElapsedRef.current = 0
    phaseStartTimeRef.current = 0
  }, [phaseDurations.inhale])

  const pauseTimer = useCallback(() => {
    setIsPaused(true)
    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current)
      rafIdRef.current = null
    }
  }, [])

  const resumeTimer = useCallback(() => {
    setIsPaused(false)
    startTimeRef.current = performance.now() - totalElapsedRef.current * 1000
  }, [])

  const startTimer = useCallback(() => {
    startTimeRef.current = performance.now()
    totalElapsedRef.current = 0
    phaseStartTimeRef.current = 0
    setIsPaused(false)
  }, [])

  // Main timer loop using requestAnimationFrame
  useEffect(() => {
    if (!isActive || isPaused || !pattern) return

    const tick = (timestamp) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp
      }

      const elapsed = (timestamp - startTimeRef.current) / 1000
      totalElapsedRef.current = elapsed

      // Calculate current cycle and phase
      const cycleElapsed = elapsed % cycleDuration
      let phaseElapsed = 0
      let currentPhase = 'inhale'
      let phaseTimeLeft = 0

      // Find current phase based on elapsed time
      for (let i = 0; i < phases.length; i++) {
        const phaseName = phases[i]
        const phaseDuration = phaseDurations[phaseName]
        
        if (cycleElapsed <= phaseElapsed + phaseDuration) {
          currentPhase = phaseName
          phaseTimeLeft = Math.ceil(phaseDuration - (cycleElapsed - phaseElapsed))
          break
        }
        phaseElapsed += phaseDuration
      }

      // Update state
      setPhase(currentPhase)
      setTimeLeft(Math.max(0, phaseTimeLeft))
      setCurrentCycle(Math.floor(elapsed / cycleDuration) + 1)

      // Continue if not completed all cycles
      if (currentCycle <= pattern.cycles) {
        rafIdRef.current = requestAnimationFrame(tick)
      }
    }

    rafIdRef.current = requestAnimationFrame(tick)

    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current)
        rafIdRef.current = null
      }
    }
  }, [isActive, isPaused, pattern, cycleDuration, currentCycle])

  // Reset when pattern changes
  useEffect(() => {
    resetTimer()
  }, [pattern, resetTimer])

  const isComplete = currentCycle > pattern?.cycles
  const progress = pattern ? (currentCycle - 1) / pattern.cycles : 0

  return {
    phase,
    timeLeft,
    currentCycle,
    totalCycles: pattern?.cycles || 0,
    isPaused,
    isComplete,
    progress,
    phaseName: phaseNames[phase] || 'Inhale',
    startTimer,
    pauseTimer,
    resumeTimer,
    resetTimer,
  }
}

# Product Requirements Document: Breathwork Pattern Generator

## 1. Product Overview

### 1.1 Product Name
Breathwork Pattern Generator

### 1.2 Product Description
A web application that generates personalized breathing patterns based on user-selected goals. The app provides real-time visual guidance for executing breathing exercises, with the Python backend delivering scientifically-informed breathing protocols tailored to specific physiological and mental states.

### 1.3 Target Users
- Individuals interested in breathwork, meditation, and self-improvement
- People seeking stress management and relaxation techniques
- Athletes and fitness enthusiasts looking for performance optimization
- Beginners who want guided breathing practices without prior knowledge

### 1.4 Core Value Proposition
Removes the guesswork from breathwork by providing scientifically-based breathing patterns tailored to specific goals, with an intuitive visual interface that makes practice accessible to anyone.

---

## 2. Goals and Success Metrics

### 2.1 Product Goals
- Simplify access to evidence-based breathwork techniques
- Provide an educational tool for learning different breathing patterns
- Create an engaging, distraction-free practice experience
- Demonstrate practical Python backend + React frontend integration

### 2.2 Success Metrics
- Session completion rate (% of users who complete a full breathing session)
- Average session duration
- Diversity of goals selected (indicating broad utility)
- Return usage within same browser session

---

## 3. User Stories

### 3.1 Primary User Stories
1. **As a stressed professional**, I want to quickly generate a calming breathing pattern so that I can reduce anxiety during a work break.

2. **As an athlete**, I want an energizing breathing protocol so that I can activate my nervous system before training.

3. **As someone with sleep issues**, I want a relaxation-focused breathing pattern so that I can wind down before bed.

4. **As a meditation practitioner**, I want a focus-oriented breathing technique so that I can improve my concentration during meditation.

5. **As a breathwork beginner**, I want clear visual guidance so that I can follow the pattern without confusion.

6. **As a curious user**, I want to understand why a particular pattern was recommended so that I can learn about breathwork principles.

---

## 4. Functional Requirements

### 4.1 Goal Selection Interface

#### 4.1.1 Available Goals
The application will support the following goals:
- **Energy/Activation** - Increase alertness, combat fatigue, pre-workout activation
- **Relaxation/Stress Relief** - Calm nervous system, reduce anxiety, general stress management
- **Sleep Preparation** - Wind down for bedtime, promote parasympathetic activation
- **Focus/Concentration** - Enhance mental clarity, improve attention span
- **Balance/Centering** - Neutral state, grounding, general wellbeing

#### 4.1.2 UI Requirements
- Clean, minimal selection interface with clear goal descriptions
- Large, touch-friendly buttons or cards for goal selection
- Optional: Brief explanation (1-2 sentences) of what each goal achieves
- Visual iconography to distinguish goals at a glance

### 4.2 Backend Pattern Generation

#### 4.2.1 Pattern Components
Each generated pattern must include:
- **Inhale duration** (seconds)
- **Inhale hold duration** (seconds, can be 0)
- **Exhale duration** (seconds)
- **Exhale hold duration** (seconds, can be 0)
- **Total cycles recommended**
- **Pattern name** (e.g., "Box Breathing", "4-7-8 Breath")
- **Explanation** - Brief description of the pattern and why it suits the goal
- **Safety notes** (if applicable, e.g., "May cause lightheadedness")

#### 4.2.2 Pattern Logic by Goal

**Energy/Activation:**
- Emphasis on inhale > exhale ratios
- Possible breath retention after inhale
- Examples: Wim Hof style (30-40 power breaths + hold), Breath of Fire variations, Bellows Breath
- Recommended: 2:1 inhale/exhale ratio or rapid breathing followed by holds

**Relaxation/Stress Relief:**
- Emphasis on exhale > inhale ratios
- Longer exhales activate parasympathetic nervous system
- Examples: 4-6-6-2 pattern, 4-4-6-2 pattern
- Recommended: 1:1.5 or 1:2 inhale/exhale ratio

**Sleep Preparation:**
- Maximum parasympathetic activation
- Very long exhales, gentle pace
- Examples: 4-7-8 breath (Andrew Weil), 4-4-8-0 pattern
- Recommended: 1:2 inhale/exhale ratio, very slow pace

**Focus/Concentration:**
- Balanced, rhythmic breathing
- Equal emphasis on all phases
- Examples: Box Breathing (4-4-4-4), Triangle Breathing (4-4-4)
- Recommended: Equal durations, moderate pace

**Balance/Centering:**
- Coherent breathing around 5-6 breaths per minute
- Equal inhale and exhale, no holds
- Examples: 5-0-5-0 pattern (coherent breathing), 6-0-6-0
- Recommended: 5-6 second inhale and exhale

#### 4.2.3 Backend API Specification

**Endpoint 1:** `GET /api/patterns/{goal}`
Returns all available patterns for a specific goal.

**Path Parameters:**
- `goal`: string (relaxation|energy|sleep|focus|balance)

**Response Body:**
```json
{
  "goal": "focus",
  "patterns": [
    {
      "id": "box-breathing",
      "name": "Box Breathing",
      "description": "Equal timing for all phases promotes mental clarity",
      "difficulty": "beginner",
      "inhale": 4,
      "inhale_hold": 4,
      "exhale": 4,
      "exhale_hold": 4,
      "cycles": 10,
      "total_duration": 160,
      "breathing_rate": 15
    }
  ]
}
```

**Endpoint 2:** `POST /api/generate-pattern`
Generates a specific pattern for execution.

**Request Body:**
```json
{
  "pattern_id": "box-breathing"
}
```

**Response Body:**
```json
{
  "pattern": {
    "id": "box-breathing",
    "name": "Box Breathing",
    "inhale": 4,
    "inhale_hold": 4,
    "exhale": 4,
    "exhale_hold": 4,
    "cycles": 10,
    "total_duration": 160,
    "breathing_rate": 15
  },
  "explanation": "This pattern uses equal timing for all phases, which helps synchronize your nervous system and promotes mental clarity and focus.",
  "safety_notes": "If you feel lightheaded, return to normal breathing.",
  "tips": [
    "Find a comfortable seated or lying position",
    "Keep your attention on the counting",
    "Let your belly expand on the inhale"
  ]
}
```

**Error Response:**
```json
{
  "error": "Invalid goal",
  "valid_goals": ["energy", "relaxation", "sleep", "focus", "balance"]
}
```

### 4.3 Breathing Exercise Interface

#### 4.3.1 Visual Guidance Component
- **Animated circle/sphere** that expands and contracts with breathing phases
- Circle expands during inhale, contracts during exhale
- Circle pauses during holds
- Smooth, calming animations (no jarring transitions)

#### 4.3.2 Text Guidance
- Clear phase labels: "Inhale", "Hold", "Exhale", "Hold"
- Countdown timer showing seconds remaining in current phase
- Current cycle number (e.g., "Cycle 3 of 8")

#### 4.3.3 Audio Cues (Optional for MVP)
- Gentle sound at phase transitions
- Optional background ambient sound
- Can be toggled on/off

#### 4.3.4 Session Controls
- **Start button** - Begins the breathing session
- **Pause button** - Pauses the current session
- **Reset button** - Returns to goal selection
- **Progress indicator** - Visual representation of completed cycles

#### 4.3.5 Pattern Information Display
- Pattern name displayed at top
- Brief explanation visible but not intrusive
- Safety notes clearly visible if applicable

### 4.4 Post-Session Screen

#### 4.4.1 Completion Summary
- Confirmation message: "Session Complete!"
- Total time spent
- Number of cycles completed
- Encouragement message

#### 4.4.2 Actions
- **Try Another Goal** button - Returns to goal selection
- **Repeat Session** button - Restarts same pattern
- **Start New Session** button - Returns to goal selection (can be combined with above)

---

## 5. Non-Functional Requirements

### 5.1 Performance
- Pattern generation API response time < 200ms
- Smooth animations at 60fps
- Timing accuracy within ±50ms for breathing phases

### 5.2 Usability
- Zero-learning curve for goal selection
- Intuitive visual guidance requiring no instruction
- Readable on screens from 320px to 2560px width
- One-handed mobile operation possible

### 5.3 Accessibility
- WCAG 2.1 AA compliance for color contrast
- Keyboard navigation support
- Screen reader compatibility for text elements
- Alternative text cues for visual elements

### 5.4 Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### 5.5 Responsive Design
- Mobile-first design approach
- Breakpoints: 320px, 768px, 1024px, 1440px
- Touch-optimized controls on mobile
- Landscape and portrait orientation support

---

## 6. Technical Architecture

### 6.1 Frontend Stack
- **Framework:** React 18+
- **State Management:** React hooks (useState, useEffect, useRef)
- **Styling:** CSS Modules or Tailwind CSS
- **Animations:** CSS animations or Framer Motion
- **HTTP Client:** Fetch API or Axios

### 6.2 Backend Stack
- **Framework:** Flask or FastAPI
- **Language:** Python 3.9+
- **API Design:** RESTful JSON API
- **CORS:** Enabled for development and production

### 6.3 Data Flow
1. User selects goal in React frontend
2. Frontend sends GET request to `/api/patterns/{goal}` to fetch all patterns for that goal
3. User selects specific pattern from available options
4. Frontend sends POST request to `/api/generate-pattern` with selected pattern ID
5. Python backend returns pattern object with all parameters
6. Frontend receives pattern and initializes breathing timer
7. Frontend manages animation and phase transitions locally using RAF + performance.now()
8. No persistence layer required (stateless application)

### 6.4 File Structure
```
breathy/
├── backend/
│   ├── main.py              # FastAPI app initialization
│   ├── routes.py            # API endpoints
│   ├── models.py            # Pydantic models
│   ├── patterns.py          # Pattern database
│   ├── requirements.txt     # Python dependencies
│   └── .env                 # Environment config
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── GoalSelector.jsx
│   │   │   ├── PatternSelector.jsx
│   │   │   ├── BreathingExercise.jsx
│   │   │   ├── BreathingCircle.jsx
│   │   │   ├── SessionComplete.jsx
│   │   │   └── LoadingSpinner.jsx
│   │   ├── hooks/
│   │   │   ├── useBreathingTimer.js
│   │   │   └── usePatternAPI.js
│   │   ├── utils/
│   │   │   └── timing.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── tailwind.config.js
│   ├── vite.config.js
│   ├── package.json
│   └── .env
├── PRD.md
└── README.md
```

### 6.5 Timing Mechanism
- Use `requestAnimationFrame` with `performance.now()` for sub-50ms accuracy
- Avoid `setInterval`/`setTimeout` due to browser throttling in background tabs
- Calculate elapsed time as `(currentTime - startTime) / 1000` for seconds precision
- Phase transitions based on cumulative elapsed time vs pattern durations

### 6.6 CORS Configuration
```python
# Backend CORS setup for local development
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Vite dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### 6.4 Deployment Architecture (Future)
- **Frontend:** Static hosting (Vercel, Netlify, or GitHub Pages)
- **Backend:** Python server (Heroku, Railway, or DigitalOcean)
- **Communication:** HTTPS REST API calls

---

## 7. User Interface Specifications

### 7.1 Screen 1: Goal Selection

**Layout:**
- App title/logo at top center
- Subtitle: "What would you like to achieve?"
- 5 goal cards in a grid (2x2 on mobile, single row on desktop for 5 items, or 2-3 row)
- Each card contains:
  - Icon representing the goal
  - Goal name (large, bold)
  - One-sentence description
  - Hover effect (desktop) or touch effect (mobile)

**Color Scheme Suggestions:**
- Energy: Orange/Red tones
- Relaxation: Blue/Teal tones
- Sleep: Deep Purple/Indigo
- Focus: Green/Yellow tones
- Balance: Neutral/Earth tones

### 7.2 Screen 2: Pattern Selection

**Layout:**
- Header: "Choose your breathing pattern" with back button
- Pattern cards in grid layout (1 column mobile, 2-3 columns desktop)
- Each pattern card shows:
  - Pattern name (large, bold)
  - Brief description (1-2 lines)
  - Difficulty badge (Beginner/Intermediate/Advanced)
  - Duration estimate (e.g., "2.5 minutes")
  - Breathing rate (e.g., "15 breaths/min")
- "Start Pattern" button on each card
- Back to goal selection option

**Color Scheme:**
- Inherit from selected goal (focus = green tones, etc.)
- Cards have subtle hover effects
- Selected pattern highlighted with border

### 7.3 Screen 3: Loading State (Brief)

**Layout:**
- Simple loading spinner or animation
- Text: "Preparing your breathing session..."
- Duration: Should be nearly instant but provides feedback

### 7.4 Screen 4: Breathing Exercise

**Layout:**
- **Header Section** (top, collapsible on scroll):
  - Pattern name
  - Small "i" info icon that shows explanation on tap/hover
  - Exit/Reset button (X icon)

- **Central Visual** (majority of screen):
  - Large circular breathing guide (60-70% of viewport)
  - Current phase text inside or just below circle: "Inhale"
  - Countdown number large and clear: "4"
  - Circle color changes subtly by phase

- **Progress Section** (bottom):
  - Cycle counter: "Cycle 3 of 8"
  - Progress bar or dot indicators
  - Control buttons:
    - Start (initially) / Pause (during session)
    - Reset

**Animation Specifications:**
- Circle scales from 0.6x to 1.0x during inhale
- Circle scales from 1.0x to 0.6x during exhale
- Circle maintains size during holds
- Transitions use cubic-bezier(0.4, 0, 0.2, 1) easing (ease-out)
- Phase transitions are smooth, not jarring
- Duration: 0.3s for scale transitions, 0.1s for phase text changes
- Use `transform: scale()` and `opacity` for GPU acceleration
- Add subtle pulsing effect during holds (opacity 0.8-1.0)

**Keyboard Shortcuts:**
- Space: Pause/Resume session
- Escape: Exit to goal selection
- R: Reset current session
- Arrow Keys: Navigate between patterns (in pattern selection)

**Touch Gestures:**
- Tap circle: Pause/Resume
- Swipe left/right: Navigate between patterns (in pattern selection)
- Long press: Show pattern info

### 7.5 Screen 5: Session Complete

**Layout:**
- Celebration icon or animation
- "Session Complete!" heading
- Summary stats in clean layout
- Action buttons stacked vertically on mobile, horizontal on desktop

---

## 8. Content Requirements

### 8.1 Pattern Database
The backend should include a curated set of patterns mapped to each goal (15 total patterns):

**Energy Patterns:**
1. **Wim Hof Basic** (Advanced): 2s inhale, 0s hold, 1s exhale × 30 cycles + 15s hold
2. **Bellows Breath** (Intermediate): 2s inhale, 0s hold, 1s exhale × 20 cycles
3. **Energizing Ratio** (Beginner): 3s inhale, 0s hold, 1.5s exhale × 15 cycles

**Relaxation Patterns:**
1. **4-6-6-2 Calm** (Beginner): 4s inhale, 6s hold, 6s exhale, 2s hold × 8 cycles
2. **Extended Exhale** (Intermediate): 4s inhale, 0s hold, 8s exhale × 10 cycles
3. **Ocean Breath** (Advanced): 5s inhale, 2s hold, 7s exhale × 8 cycles

**Sleep Patterns:**
1. **4-7-8 Sleep** (Beginner): 4s inhale, 7s hold, 8s exhale × 6 cycles
2. **Gentle Sleep** (Intermediate): 4s inhale, 4s hold, 8s exhale × 8 cycles
3. **Deep Sleep** (Advanced): 3s inhale, 0s hold, 6s exhale × 10 cycles

**Focus Patterns:**
1. **Box Breathing** (Beginner): 4s inhale, 4s hold, 4s exhale, 4s hold × 10 cycles
2. **Triangle Breathing** (Intermediate): 4s inhale, 4s hold, 4s exhale × 12 cycles
3. **Tactical Breathing** (Advanced): 4s inhale, 4s hold, 4s exhale, 4s hold × 8 cycles

**Balance Patterns:**
1. **Coherent Breathing** (Beginner): 5s inhale, 0s hold, 5s exhale × 10 cycles
2. **Heart Coherence** (Intermediate): 6s inhale, 0s hold, 6s exhale × 8 cycles
3. **Balanced Foundation** (Advanced): 4s inhale, 0s hold, 4s exhale × 12 cycles

### 8.2 Educational Content
Each pattern should include:
- 2-3 sentence explanation of physiological mechanism
- When to use this pattern
- What to expect during practice
- Any safety considerations

### 8.3 Safety Disclaimers
Include appropriate warnings:
- "Some breathing techniques may cause lightheadedness"
- "If you feel uncomfortable, return to normal breathing"
- "Consult a healthcare provider if you have respiratory conditions"
- "Not recommended during pregnancy without medical guidance"

---

## 9. Future Enhancements (Post-MVP)

### 9.1 Phase 2 Features
- User preference for beginner/intermediate/advanced variations
- Duration customization (5, 10, 15, 20 minute sessions)
- Background soundscapes (ocean, rain, forest)
- Multiple pattern suggestions per goal with user selection
- Dark mode toggle

### 9.2 Phase 3 Features
- Local storage of session history (dates, durations, goals)
- Simple statistics dashboard (total sessions, favorite goals)
- Custom pattern builder
- Export session data
- Progressive Web App (PWA) capabilities for offline use

### 9.3 Phase 4 Features
- Optional user accounts (if adding authentication later)
- Saved favorite patterns
- Session scheduling/reminders
- Integration with wearables for HRV feedback
- Guided audio instructions narration

---

## 10. Development Phases

### 10.1 MVP Scope (Phase 1)
**Frontend:**
- Goal selection screen
- Single pattern per goal (hardcoded on backend)
- Breathing exercise screen with visual circle
- Basic animation and timing
- Session complete screen
- Responsive design for mobile and desktop

**Backend:**
- Single `/api/generate-pattern` endpoint
- Pattern logic for 5 goals
- Return pattern specifications
- CORS configuration

**Timeline Estimate:** 2-3 weeks for learning developer

### 10.2 Refinement Phase
- Improved animations and visual polish
- Multiple pattern options per goal
- Enhanced explanations and educational content
- Audio cues
- Accessibility improvements

### 10.3 Enhancement Phase
- Features from Section 9 based on user feedback

---

## 11. Success Criteria for MVP

### 11.1 Functional Success
- [ ] All 5 goals generate appropriate patterns
- [ ] Breathing timer executes accurately
- [ ] Visual circle animates smoothly
- [ ] User can complete full session without errors
- [ ] App works on mobile and desktop browsers

### 11.2 Quality Success
- [ ] Pattern timing feels natural and effective
- [ ] UI is intuitive without instruction
- [ ] No jarring transitions or visual glitches
- [ ] Explanations are clear and helpful
- [ ] App feels calm and focused (not cluttered)

### 11.3 Learning Success (Personal Goal)
- [ ] Demonstrates React state management
- [ ] Shows Python backend API design
- [ ] Implements smooth animations in React
- [ ] Showcases responsive design principles
- [ ] Uses proper REST API communication

---

## 12. Open Questions & Decisions Needed

1. **Pattern Selection Logic:** Should backend randomly select from multiple patterns per goal, or deterministically return the same pattern?
   - **Recommendation:** Start with deterministic (same pattern per goal), add randomization in Phase 2

2. **Audio Implementation:** Include in MVP or defer?
   - **Recommendation:** Defer to Phase 2 to keep MVP simple

3. **Timing Precision:** How to handle browser tab backgrounding affecting timers?
   - **Recommendation:** Use `requestAnimationFrame` or Web Workers for accurate timing

4. **Mobile Vibration:** Should app use vibration API for phase transitions on mobile?
   - **Recommendation:** Interesting addition for Phase 2

5. **Safety Warnings:** Where to display? Modal on first use vs. always visible?
   - **Recommendation:** Brief disclaimer on goal selection screen, pattern-specific warnings with each pattern

---

## 13. Appendix

### 13.1 Research References
- Nestor, James. "Breath: The New Science of a Lost Art"
- Brown & Gerbarg. "The Healing Power of the Breath"
- Studies on Heart Rate Variability and coherent breathing
- Wim Hof Method documentation
- Navy SEAL box breathing techniques
- Andrew Weil's 4-7-8 breathing technique

### 13.2 Inspirational Design References
- Calm app breathing exercises
- Headspace breathing animations
- Oak meditation app
- Breathwrk app patterns

### 13.3 Technical References
- React Animation best practices
- Web Audio API documentation
- Python Flask/FastAPI quickstart guides
- requestAnimationFrame timing precision

---

## Document Control
- **Version:** 1.0
- **Created:** October 10, 2025
- **Status:** Draft for Review
- **Next Review:** Upon development kickoff
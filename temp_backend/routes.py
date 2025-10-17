from fastapi import APIRouter, HTTPException
from models import PatternsListResponse, PatternResponse, GeneratePatternRequest, ErrorResponse
from patterns import get_patterns_by_goal, get_pattern_by_id, get_all_goals

router = APIRouter()

@router.get("/patterns/{goal}", response_model=PatternsListResponse)
async def get_patterns(goal: str):
    """Get all available patterns for a specific goal."""
    if goal not in get_all_goals():
        raise HTTPException(
            status_code=400,
            detail=ErrorResponse(
                error="Invalid goal",
                valid_goals=get_all_goals()
            ).dict()
        )
    
    patterns = get_patterns_by_goal(goal)
    return PatternsListResponse(goal=goal, patterns=patterns)

@router.post("/generate-pattern", response_model=PatternResponse)
async def generate_pattern(request: GeneratePatternRequest):
    """Generate a specific pattern for execution."""
    pattern = get_pattern_by_id(request.pattern_id)
    
    if not pattern:
        raise HTTPException(
            status_code=404,
            detail=f"Pattern with ID '{request.pattern_id}' not found"
        )
    
    # Generate explanation based on pattern characteristics
    explanation = generate_explanation(pattern)
    safety_notes = generate_safety_notes(pattern)
    tips = generate_tips(pattern)
    
    return PatternResponse(
        pattern=pattern,
        explanation=explanation,
        safety_notes=safety_notes,
        tips=tips
    )

def generate_explanation(pattern):
    """Generate detailed explanation text for each specific pattern."""
    explanations = {
        # Energy patterns
        "wim-hof-basic": "The Wim Hof Method combines rapid breathing with breath retention to activate your sympathetic nervous system, increase oxygen levels, and boost energy. This powerful technique, developed by the 'Iceman' Wim Hof, helps build resilience and mental toughness while providing an immediate energy surge.",
        "bellows-breath": "Bellows Breath (Bhastrika) is a traditional yogic breathing technique that rapidly pumps energy through your system. The quick, forceful breaths increase circulation, warm the body, and activate the nervous system for immediate alertness and vitality.",
        "energizing-ratio": "This gentle energizing pattern uses a 2:1 inhale-to-exhale ratio to gradually increase oxygen intake while maintaining comfort. Perfect for beginners, it provides a gentle energy boost without the intensity of more advanced techniques.",
        
        # Relaxation patterns
        "calm-4662": "The 4-6-6-2 pattern is specifically designed to activate your parasympathetic nervous system through extended exhales and gentle holds. This creates a deep sense of calm and relaxation by slowing your heart rate and reducing stress hormones.",
        "extended-exhale": "Extended exhales are one of the most effective ways to trigger the relaxation response. By making your exhale twice as long as your inhale, you activate the vagus nerve, which signals your body to rest and digest.",
        "ocean-breath": "Ocean Breath (Ujjayi) mimics the sound and rhythm of ocean waves, creating a meditative state. The controlled breathing through the nose with a slight constriction creates a soothing sound that helps focus the mind and calm the nervous system.",
        
        # Sleep patterns
        "478-sleep": "The 4-7-8 technique, developed by Dr. Andrew Weil, is specifically designed to help you fall asleep faster. The extended exhale (8 seconds) activates your parasympathetic nervous system, while the hold (7 seconds) allows oxygen to fully circulate, promoting deep relaxation.",
        "sleep-prep": "This gentle pattern prepares your body for sleep by gradually slowing your breathing rate and activating the rest-and-digest response. The extended exhales help release tension and quiet the mind.",
        "deep-sleep": "Designed for deep sleep preparation, this pattern uses very slow, extended exhales to maximize parasympathetic activation. The long holds allow your body to fully relax and prepare for restorative sleep.",
        
        # Focus patterns
        "box-breathing": "Box Breathing (also called Square Breathing) uses equal timing for all four phases, creating perfect balance and mental clarity. This technique is used by Navy SEALs, athletes, and executives to maintain focus under pressure.",
        "triangle-breathing": "Triangle Breathing eliminates the final hold, creating a three-phase rhythm that's easier to maintain while still providing the focus benefits. The equal timing helps synchronize your brainwaves for improved concentration.",
        "tactical-breathing": "Tactical Breathing is the military's go-to technique for high-stress situations. The 4-4-4-4 pattern helps regulate the nervous system and maintain mental clarity even in extreme circumstances.",
        
        # Balance patterns
        "coherent-breathing": "Coherent Breathing synchronizes your heart rate variability (HRV) by breathing at exactly 5-6 breaths per minute. This creates optimal coherence between your heart and brain, promoting emotional balance and stress resilience.",
        "heart-coherence": "Heart Coherence breathing at 6-second intervals creates the ideal rhythm for heart rate variability. This technique is used in biofeedback therapy to improve emotional regulation and overall well-being.",
        "balanced-foundation": "This foundational pattern provides a simple, balanced approach to breathing that can be used anytime, anywhere. The equal inhale and exhale create a sense of grounding and centering."
    }
    
    return explanations.get(pattern.id, f"This breathing pattern uses a {pattern.inhale}-{pattern.inhale_hold}-{pattern.exhale}-{pattern.exhale_hold} rhythm to help you achieve your breathing goals.")

def generate_safety_notes(pattern):
    """Generate comprehensive safety notes for each specific pattern."""
    safety_notes = {
        # Energy patterns
        "wim-hof-basic": "WARNING: This is an advanced technique that can cause lightheadedness, tingling, or dizziness. Never practice while driving or in water. Stop immediately if you feel uncomfortable. Not recommended for pregnant women, people with heart conditions, or those with respiratory issues. Always practice in a safe environment.",
        "bellows-breath": "May cause lightheadedness or dizziness due to rapid breathing. Stop if you feel uncomfortable, dizzy, or nauseous. Not recommended for people with high blood pressure, heart conditions, or during pregnancy. Practice on an empty stomach.",
        "energizing-ratio": "Generally safe for most people. Stop if you feel lightheaded or uncomfortable. If you have respiratory conditions, consult your healthcare provider before practicing.",
        
        # Relaxation patterns
        "calm-4662": "Very safe for most people. If you feel uncomfortable during holds, reduce the hold time. This pattern is generally beneficial for stress and anxiety.",
        "extended-exhale": "Safe for most people. The extended exhales may feel unusual at first but are generally very calming. If you feel dizzy, return to normal breathing.",
        "ocean-breath": "Very safe technique. The slight constriction in the throat should be gentle, not forced. If you feel any throat discomfort, reduce the constriction.",
        
        # Sleep patterns
        "478-sleep": "Very safe and gentle technique. The extended exhale may feel unusual at first but is designed to be relaxing. If you feel uncomfortable, reduce the hold time.",
        "sleep-prep": "Safe for most people. The slow breathing may feel unusual if you're used to shallow breathing, but this is normal and beneficial.",
        "deep-sleep": "Safe and gentle technique. The very slow pace may feel challenging at first, but this is normal. If you feel uncomfortable, return to normal breathing.",
        
        # Focus patterns
        "box-breathing": "Very safe technique used by military and athletes. The equal timing is designed to be comfortable and sustainable. If you feel uncomfortable, reduce the hold times.",
        "triangle-breathing": "Safe for most people. The three-phase rhythm is easier than four-phase breathing. If you feel uncomfortable, reduce the hold time.",
        "tactical-breathing": "Safe technique designed for high-stress situations. The equal timing helps maintain comfort even under pressure. If you feel uncomfortable, reduce the hold times.",
        
        # Balance patterns
        "coherent-breathing": "Very safe technique used in therapy and biofeedback. The 5-6 breath per minute rate is optimal for most people. If you feel uncomfortable, adjust the pace slightly.",
        "heart-coherence": "Safe technique used in clinical settings. The 6-second rhythm is designed to be comfortable and sustainable. If you feel uncomfortable, adjust the pace.",
        "balanced-foundation": "Very safe foundational technique. The equal timing is designed to be comfortable and natural. If you feel uncomfortable, return to normal breathing."
    }
    
    return safety_notes.get(pattern.id, "If you feel uncomfortable at any time, return to normal breathing. Consult your healthcare provider if you have respiratory conditions.")

def generate_tips(pattern):
    """Generate specific practice tips for each pattern."""
    tips_by_pattern = {
        # Energy patterns
        "wim-hof-basic": [
            "Practice on an empty stomach for best results",
            "Start with fewer cycles and gradually increase",
            "Focus on deep, powerful breaths through the nose",
            "Keep your shoulders relaxed during rapid breathing",
            "If you feel dizzy, stop and breathe normally",
            "Practice in a safe environment where you can lie down if needed"
        ],
        "bellows-breath": [
            "Keep your shoulders relaxed and let your belly do the work",
            "Breathe through your nose with equal inhale and exhale force",
            "Start slowly and gradually increase the pace",
            "Stop if you feel dizzy or lightheaded",
            "Practice on an empty stomach",
            "Keep your attention on the rhythm, not the intensity"
        ],
        "energizing-ratio": [
            "Focus on making the inhale twice as long as the exhale",
            "Breathe through your nose for better oxygen absorption",
            "Keep your shoulders relaxed and let your belly expand",
            "Start with fewer cycles and build up gradually",
            "If you feel lightheaded, return to normal breathing"
        ],
        
        # Relaxation patterns
        "calm-4662": [
            "Find a comfortable seated or lying position",
            "Let your exhale be longer and more relaxed than your inhale",
            "During holds, don't force the breath - just pause naturally",
            "Focus on the counting to keep your mind engaged",
            "If the holds feel too long, reduce them to 4 seconds",
            "Practice in a quiet environment for best results"
        ],
        "extended-exhale": [
            "Make your exhale twice as long as your inhale",
            "Breathe through your nose for better relaxation response",
            "Let your belly naturally fall during the long exhale",
            "Focus on releasing tension with each exhale",
            "If 8 seconds feels too long, start with 6 seconds",
            "Practice lying down for maximum relaxation"
        ],
        "ocean-breath": [
            "Create a gentle constriction in the back of your throat",
            "The sound should be like ocean waves, not forced",
            "Keep your mouth closed and breathe through your nose",
            "Let the sound be soft and soothing",
            "If your throat feels tense, reduce the constriction",
            "Focus on the sound to help quiet your mind"
        ],
        
        # Sleep patterns
        "478-sleep": [
            "Practice lying down in bed for best results",
            "Place the tip of your tongue behind your upper teeth",
            "Exhale completely before starting the pattern",
            "The 7-second hold should feel comfortable, not forced",
            "If 8 seconds feels too long, start with 6 seconds",
            "Practice this technique when you're ready to sleep"
        ],
        "sleep-prep": [
            "Practice in bed or a comfortable lying position",
            "Let your body relax completely with each exhale",
            "Focus on releasing tension from your muscles",
            "If you feel uncomfortable, return to normal breathing",
            "The slow pace may feel unusual at first - this is normal",
            "Practice in a dark, quiet environment"
        ],
        "deep-sleep": [
            "Practice lying down in your sleeping position",
            "Let your body feel heavy and relaxed",
            "Focus on the slow, gentle rhythm",
            "If the pace feels too slow, you can adjust it slightly",
            "The long holds help prepare your body for deep sleep",
            "Practice in a cool, dark room"
        ],
        
        # Focus patterns
        "box-breathing": [
            "Find a comfortable seated position with your back straight",
            "Count silently to maintain the rhythm",
            "Keep your shoulders relaxed throughout",
            "The equal timing creates perfect balance",
            "If 4 seconds feels too long, start with 3 seconds",
            "Practice with your eyes closed for better focus"
        ],
        "triangle-breathing": [
            "Focus on the three equal phases: inhale, hold, exhale",
            "Keep your attention on the counting",
            "The rhythm should feel natural and comfortable",
            "If the hold feels too long, reduce it to 3 seconds",
            "Practice in a quiet environment for better concentration",
            "Keep your shoulders relaxed and breathe from your belly"
        ],
        "tactical-breathing": [
            "Practice in a comfortable seated position",
            "Count silently to maintain the 4-4-4-4 rhythm",
            "Keep your shoulders relaxed and breathe from your belly",
            "The equal timing helps maintain focus under pressure",
            "If you feel uncomfortable, reduce the hold times",
            "This technique works best with regular practice"
        ],
        
        # Balance patterns
        "coherent-breathing": [
            "Breathe at exactly 5-6 breaths per minute for optimal HRV",
            "Keep your shoulders relaxed and breathe from your belly",
            "Focus on smooth, even breathing without pauses",
            "The rhythm should feel natural and comfortable",
            "Practice in a quiet environment for best results",
            "This technique improves with regular practice"
        ],
        "heart-coherence": [
            "Breathe at exactly 6-second intervals for optimal heart coherence",
            "Keep your attention on the rhythm, not the time",
            "The 6-second rhythm should feel natural and comfortable",
            "Practice in a comfortable seated position",
            "This technique is most effective with regular practice",
            "Focus on smooth, even breathing without force"
        ],
        "balanced-foundation": [
            "Keep your shoulders relaxed and breathe from your belly",
            "The equal timing should feel natural and comfortable",
            "Focus on smooth, even breathing without pauses",
            "Practice in any comfortable position",
            "This foundational technique can be used anywhere",
            "The rhythm should feel grounding and centering"
        ]
    }
    
    return tips_by_pattern.get(pattern.id, [
        "Find a comfortable seated or lying position",
        "Keep your attention on the counting",
        "Let your belly expand on the inhale",
        "If you feel uncomfortable, return to normal breathing"
    ])

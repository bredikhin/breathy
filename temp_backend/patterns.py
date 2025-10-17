from models import Pattern

# Complete pattern database with 15 patterns (5 goals × 3 patterns each)
PATTERNS = {
    "energy": [
        Pattern(
            id="wim-hof-basic",
            name="Wim Hof Basic",
            description="Power breathing followed by breath retention for energy activation",
            difficulty="advanced",
            inhale=2,
            inhale_hold=0,
            exhale=1,
            exhale_hold=0,
            cycles=30,
            total_duration=90,
            breathing_rate=20
        ),
        Pattern(
            id="bellows-breath",
            name="Bellows Breath",
            description="Rapid breathing pattern to energize and activate",
            difficulty="intermediate",
            inhale=2,
            inhale_hold=0,
            exhale=1,
            exhale_hold=0,
            cycles=20,
            total_duration=60,
            breathing_rate=20
        ),
        Pattern(
            id="energizing-ratio",
            name="Energizing Ratio",
            description="2:1 inhale to exhale ratio for gentle energy boost",
            difficulty="beginner",
            inhale=3,
            inhale_hold=0,
            exhale=1,
            exhale_hold=0,
            cycles=15,
            total_duration=60,
            breathing_rate=15
        ),
    ],
    "relaxation": [
        Pattern(
            id="calm-4662",
            name="4-6-6-2 Calm",
            description="Balanced calming breath with gentle holds",
            difficulty="beginner",
            inhale=4,
            inhale_hold=6,
            exhale=6,
            exhale_hold=2,
            cycles=8,
            total_duration=144,
            breathing_rate=10
        ),
        Pattern(
            id="extended-exhale",
            name="Extended Exhale",
            description="Long exhales to activate parasympathetic nervous system",
            difficulty="intermediate",
            inhale=4,
            inhale_hold=0,
            exhale=8,
            exhale_hold=0,
            cycles=10,
            total_duration=120,
            breathing_rate=5
        ),
        Pattern(
            id="ocean-breath",
            name="Ocean Breath",
            description="Deep, rhythmic breathing like ocean waves",
            difficulty="advanced",
            inhale=5,
            inhale_hold=2,
            exhale=7,
            exhale_hold=0,
            cycles=8,
            total_duration=112,
            breathing_rate=7
        ),
    ],
    "sleep": [
        Pattern(
            id="478-sleep",
            name="4-7-8 Sleep",
            description="Andrew Weil's classic sleep preparation technique",
            difficulty="beginner",
            inhale=4,
            inhale_hold=7,
            exhale=8,
            exhale_hold=0,
            cycles=6,
            total_duration=114,
            breathing_rate=3
        ),
        Pattern(
            id="gentle-sleep",
            name="Gentle Sleep",
            description="Gentle sleep inducer with extended exhale",
            difficulty="intermediate",
            inhale=4,
            inhale_hold=4,
            exhale=8,
            exhale_hold=0,
            cycles=8,
            total_duration=128,
            breathing_rate=4
        ),
        Pattern(
            id="deep-sleep",
            name="Deep Sleep",
            description="Very slow, soporific pattern for deep relaxation",
            difficulty="advanced",
            inhale=3,
            inhale_hold=0,
            exhale=6,
            exhale_hold=0,
            cycles=10,
            total_duration=90,
            breathing_rate=7
        ),
    ],
    "focus": [
        Pattern(
            id="box-breathing",
            name="Box Breathing",
            description="Equal timing for all phases promotes mental clarity",
            difficulty="beginner",
            inhale=4,
            inhale_hold=4,
            exhale=4,
            exhale_hold=4,
            cycles=10,
            total_duration=160,
            breathing_rate=15
        ),
        Pattern(
            id="triangle-breathing",
            name="Triangle Breathing",
            description="Three-phase breathing for sustained focus",
            difficulty="intermediate",
            inhale=4,
            inhale_hold=4,
            exhale=4,
            exhale_hold=0,
            cycles=12,
            total_duration=144,
            breathing_rate=5
        ),
        Pattern(
            id="tactical-breathing",
            name="Tactical Breathing",
            description="Navy SEAL technique for high-stress situations",
            difficulty="advanced",
            inhale=4,
            inhale_hold=4,
            exhale=4,
            exhale_hold=4,
            cycles=8,
            total_duration=128,
            breathing_rate=4
        ),
    ],
    "balance": [
        Pattern(
            id="coherent-breathing",
            name="Coherent Breathing",
            description="5-6 breaths per minute for heart coherence",
            difficulty="beginner",
            inhale=5,
            inhale_hold=0,
            exhale=5,
            exhale_hold=0,
            cycles=10,
            total_duration=100,
            breathing_rate=6
        ),
        Pattern(
            id="heart-coherence",
            name="Heart Coherence",
            description="6-second breathing for optimal heart rate variability",
            difficulty="intermediate",
            inhale=6,
            inhale_hold=0,
            exhale=6,
            exhale_hold=0,
            cycles=8,
            total_duration=96,
            breathing_rate=5
        ),
        Pattern(
            id="balanced-foundation",
            name="Balanced Foundation",
            description="Simple 4-4 pattern for grounding and centering",
            difficulty="advanced",
            inhale=4,
            inhale_hold=0,
            exhale=4,
            exhale_hold=0,
            cycles=12,
            total_duration=96,
            breathing_rate=8
        ),
    ],
}

def get_patterns_by_goal(goal: str) -> list[Pattern]:
    """Get all patterns for a specific goal."""
    return PATTERNS.get(goal, [])

def get_pattern_by_id(pattern_id: str) -> Pattern | None:
    """Get a specific pattern by ID."""
    for goal_patterns in PATTERNS.values():
        for pattern in goal_patterns:
            if pattern.id == pattern_id:
                return pattern
    return None

def get_all_goals() -> list[str]:
    """Get list of all available goals."""
    return list(PATTERNS.keys())

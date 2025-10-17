# Breathwork Pattern Generator

A modern web application that generates personalized breathing patterns based on user-selected goals. The app provides real-time visual guidance for executing breathing exercises, with a Python backend delivering scientifically-informed breathing protocols tailored to specific physiological and mental states.

**🎓 Perfect for Python Learning!** This repository is designed as a hands-on learning starter for Python web development. Complete the exercises to learn modern Python, FastAPI, databases, testing, authentication, and deployment.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python 3.9+](https://img.shields.io/badge/python-3.9+-blue.svg)](https://www.python.org/downloads/)
[![React 18](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.119+-green.svg)](https://fastapi.tiangolo.com/)
[![Learning Starter](https://img.shields.io/badge/Learning-Starter-orange.svg)](EXERCISES.md)

## 🎓 Learning Resources

- **[📚 EXERCISES.md](EXERCISES.md)** - 10 hands-on Python exercises to learn web development
- **[📖 LEARNING_GUIDE.md](LEARNING_GUIDE.md)** - Complete learning path and project overview
- **[🔗 RESOURCES.md](RESOURCES.md)** - Curated Python learning resources and documentation

## 🌟 Features

- **5 Goal Categories**: Focus, Energy, Relaxation, Sleep, and Balance
- **15 Breathing Patterns**: 3 patterns per goal with varying difficulty levels
- **Real-time Visual Guidance**: Animated breathing circle with accurate timing
- **Pattern Selection**: Choose from multiple patterns per goal
- **Responsive Design**: Works seamlessly on mobile and desktop
- **Keyboard Shortcuts**: Space to pause/resume, R to reset, Esc to exit
- **Scientific Foundation**: Based on research-backed breathing techniques

## 🚀 Quick Start

### Prerequisites
- Python 3.9+
- Node.js 20+
- uv (Python package manager)
- npm

### Backend Setup
```bash
cd backend
uv sync
uv run uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

## 🛠 Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **uv** - Fast Python package manager
- **Pydantic** - Data validation and serialization

### Frontend
- **React 18** - UI library
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Custom Hooks** - useBreathingTimer for precise timing


## API Endpoints

### Get Patterns for Goal
```
GET /api/patterns/{goal}
```
Returns all available patterns for a specific goal (focus, energy, relaxation, sleep, balance).

### Generate Pattern
```
POST /api/generate-pattern
Content-Type: application/json

{
  "pattern_id": "box-breathing"
}
```
Returns a specific pattern with explanation, safety notes, and tips.

## Project Structure

```
breathy/
├── backend/
│   ├── main.py              # FastAPI app
│   ├── routes.py            # API endpoints
│   ├── models.py            # Pydantic models
│   ├── patterns.py          # Pattern database
│   └── requirements.txt     # Dependencies
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── hooks/          # Custom hooks
│   │   └── App.jsx         # Main app
│   ├── tailwind.config.js  # Tailwind config
│   └── package.json        # Dependencies
└── README.md
```

## Breathing Patterns

### Focus Patterns
- **Box Breathing** (Beginner): 4-4-4-4 × 10 cycles
- **Triangle Breathing** (Intermediate): 4-4-4-0 × 12 cycles  
- **Tactical Breathing** (Advanced): 4-4-4-4 × 8 cycles

### Energy Patterns
- **Energizing Ratio** (Beginner): 3-0-1.5-0 × 15 cycles
- **Bellows Breath** (Intermediate): 2-0-1-0 × 20 cycles
- **Wim Hof Basic** (Advanced): 2-0-1-0 × 30 cycles + hold

### Relaxation Patterns
- **4-6-6-2 Calm** (Beginner): 4-6-6-2 × 8 cycles
- **Extended Exhale** (Intermediate): 4-0-8-0 × 10 cycles
- **Ocean Breath** (Advanced): 5-2-7-0 × 8 cycles

### Sleep Patterns
- **4-7-8 Sleep** (Beginner): 4-7-8-0 × 6 cycles
- **Gentle Sleep** (Intermediate): 4-4-8-0 × 8 cycles
- **Deep Sleep** (Advanced): 3-0-6-0 × 10 cycles

### Balance Patterns
- **Coherent Breathing** (Beginner): 5-0-5-0 × 10 cycles
- **Heart Coherence** (Intermediate): 6-0-6-0 × 8 cycles
- **Balanced Foundation** (Advanced): 4-0-4-0 × 12 cycles

## Development

### Timing Accuracy
The app uses `requestAnimationFrame` with `performance.now()` for sub-50ms timing accuracy, avoiding browser throttling issues with `setInterval`.

### Animation System
CSS keyframe animations with GPU acceleration using `transform` and `opacity` properties for smooth 60fps performance.

### Color Schemes
Each goal has a custom color palette defined in Tailwind config:
- Focus: Green tones
- Energy: Orange/amber tones  
- Relaxation: Blue/teal tones
- Sleep: Purple/indigo tones
- Balance: Neutral/earth tones

## 📚 API Documentation

### Get Patterns for Goal
```
GET /api/patterns/{goal}
```
Returns all available patterns for a specific goal (focus, energy, relaxation, sleep, balance).

### Generate Pattern
```
POST /api/generate-pattern
Content-Type: application/json

{
  "pattern_id": "box-breathing"
}
```
Returns a specific pattern with explanation, safety notes, and tips.

## 🏗 Project Structure

```
breathy/
├── backend/
│   ├── main.py              # FastAPI app
│   ├── routes.py            # API endpoints
│   ├── models.py            # Pydantic models
│   ├── patterns.py          # Pattern database
│   └── pyproject.toml       # Dependencies
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── hooks/          # Custom hooks
│   │   └── App.jsx         # Main app
│   ├── tailwind.config.js  # Tailwind config
│   └── package.json        # Dependencies
├── CONTRIBUTING.md          # Contribution guidelines
├── LICENSE                  # MIT License
└── README.md               # This file
```

## 🧘‍♀️ Breathing Patterns

### Focus Patterns
- **Box Breathing** (Beginner): 4-4-4-4 × 10 cycles
- **Triangle Breathing** (Intermediate): 4-4-4-0 × 12 cycles  
- **Tactical Breathing** (Advanced): 4-4-4-4 × 8 cycles

### Energy Patterns
- **Energizing Ratio** (Beginner): 3-0-1.5-0 × 15 cycles
- **Bellows Breath** (Intermediate): 2-0-1-0 × 20 cycles
- **Wim Hof Basic** (Advanced): 2-0-1-0 × 30 cycles + hold

### Relaxation Patterns
- **4-6-6-2 Calm** (Beginner): 4-6-6-2 × 8 cycles
- **Extended Exhale** (Intermediate): 4-0-8-0 × 10 cycles
- **Ocean Breath** (Advanced): 5-2-7-0 × 8 cycles

### Sleep Patterns
- **4-7-8 Sleep** (Beginner): 4-7-8-0 × 6 cycles
- **Gentle Sleep** (Intermediate): 4-4-8-0 × 8 cycles
- **Deep Sleep** (Advanced): 3-0-6-0 × 10 cycles

### Balance Patterns
- **Coherent Breathing** (Beginner): 5-0-5-0 × 10 cycles
- **Heart Coherence** (Intermediate): 6-0-6-0 × 8 cycles
- **Balanced Foundation** (Advanced): 4-0-4-0 × 12 cycles

## 🔬 Development

### Timing Accuracy
The app uses `requestAnimationFrame` with `performance.now()` for sub-50ms timing accuracy, avoiding browser throttling issues with `setInterval`.

### Animation System
CSS keyframe animations with GPU acceleration using `transform` and `opacity` properties for smooth 60fps performance.

### Color Schemes
Each goal has a custom color palette defined in Tailwind config:
- Focus: Green tones
- Energy: Orange/amber tones  
- Relaxation: Blue/teal tones
- Sleep: Purple/indigo tones
- Balance: Neutral/earth tones

## 🎓 Learning Path

### For Python Beginners
1. **Start with [LEARNING_GUIDE.md](LEARNING_GUIDE.md)** - Understand the project and learning objectives
2. **Follow [EXERCISES.md](EXERCISES.md)** - Complete exercises 1-3 for foundation skills
3. **Use [RESOURCES.md](RESOURCES.md)** - Reference Python learning materials
4. **Build your skills** - Progress through exercises 4-10 for advanced concepts

### For Experienced Developers
- **Jump to specific exercises** that interest you
- **Extend the application** with your own features
- **Contribute improvements** to the learning materials
- **Help other learners** in the community

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Based on scientific research from "Breath: The New Science of a Lost Art" by James Nestor
- Inspired by techniques from Wim Hof, Andrew Weil, and Navy SEAL breathing protocols
- Built with modern web technologies for optimal performance and user experience

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Check the [Contributing Guidelines](CONTRIBUTING.md)
- Review the [API Documentation](http://localhost:8000/docs) when running locally

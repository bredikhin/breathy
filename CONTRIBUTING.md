# Contributing to Breathwork Pattern Generator

Thank you for your interest in contributing to the Breathwork Pattern Generator! This document provides guidelines and information for contributors.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [Contributing Guidelines](#contributing-guidelines)
- [Pull Request Process](#pull-request-process)
- [Issue Reporting](#issue-reporting)
- [Development Workflow](#development-workflow)

## Code of Conduct

This project follows a code of conduct that we expect all contributors to adhere to. Please be respectful, inclusive, and constructive in all interactions.

## Getting Started

1. Fork the repository on GitHub
2. Clone your fork locally
3. Set up the development environment (see [Development Setup](#development-setup))
4. Create a new branch for your feature or bugfix
5. Make your changes
6. Test your changes thoroughly
7. Submit a pull request

## Development Setup

### Prerequisites

- Python 3.9+ (recommended: 3.13)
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

### Running Tests

```bash
# Backend tests
cd backend
uv run pytest

# Frontend tests
cd frontend
npm test
```

## Contributing Guidelines

### What We're Looking For

- **Bug fixes**: Fix issues in the codebase
- **Feature enhancements**: Add new breathing patterns or improve existing functionality
- **Documentation**: Improve README, code comments, or API documentation
- **Performance improvements**: Optimize timing accuracy or animation performance
- **Accessibility**: Improve screen reader support, keyboard navigation, etc.
- **Mobile improvements**: Enhance touch interactions and responsive design

### Code Style

#### Python (Backend)
- Follow PEP 8 style guidelines
- Use type hints where appropriate
- Write docstrings for functions and classes
- Use meaningful variable and function names

#### JavaScript/React (Frontend)
- Use functional components with hooks
- Follow React best practices
- Use meaningful component and variable names
- Add PropTypes or TypeScript types where helpful

### Commit Messages

Use clear, descriptive commit messages:

```
feat: add new breathing pattern for anxiety relief
fix: correct timing accuracy in breathing timer
docs: update API documentation for pattern endpoints
style: improve mobile responsiveness of breathing circle
refactor: extract breathing pattern logic into separate module
```

## Pull Request Process

1. **Create a feature branch** from `main`
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes** following the coding guidelines

3. **Test your changes**
   - Run the backend server and ensure all endpoints work
   - Test the frontend in multiple browsers
   - Verify mobile responsiveness
   - Test breathing pattern timing accuracy

4. **Update documentation** if needed
   - Update README.md if you add new features
   - Update API documentation for backend changes
   - Add comments for complex code

5. **Submit your pull request**
   - Provide a clear description of what you changed
   - Reference any related issues
   - Include screenshots for UI changes
   - Ensure all checks pass

### Pull Request Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Backend tests pass
- [ ] Frontend tests pass
- [ ] Manual testing completed
- [ ] Mobile testing completed

## Screenshots (if applicable)
Add screenshots for UI changes

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No breaking changes (or clearly documented)
```

## Issue Reporting

When reporting issues, please include:

1. **Clear description** of the problem
2. **Steps to reproduce** the issue
3. **Expected behavior** vs actual behavior
4. **Environment details** (browser, OS, device)
5. **Screenshots** if applicable
6. **Console errors** if any

### Issue Labels

- `bug`: Something isn't working
- `enhancement`: New feature or request
- `documentation`: Improvements to documentation
- `good first issue`: Good for newcomers
- `help wanted`: Extra attention is needed
- `question`: Further information is requested

## Development Workflow

### Adding New Breathing Patterns

1. **Backend**: Add pattern to `patterns.py`
   ```python
   {
       "id": "new-pattern",
       "name": "New Pattern Name",
       "description": "Pattern description",
       "difficulty": "beginner|intermediate|advanced",
       "inhale": 4,
       "inhale_hold": 0,
       "exhale": 6,
       "exhale_hold": 0,
       "cycles": 10,
       "total_duration": 100,
       "breathing_rate": 12
   }
   ```

2. **Frontend**: Pattern will automatically appear in the UI

### Improving Timing Accuracy

The app uses `requestAnimationFrame` with `performance.now()` for precise timing. When working on timing improvements:

1. Test in different browsers
2. Test with browser tab in background
3. Test on different devices (mobile vs desktop)
4. Verify timing accuracy with external timer

### Adding New Features

1. **Plan the feature** - consider user experience and technical implementation
2. **Update backend** if needed (new endpoints, data models)
3. **Update frontend** with new UI components
4. **Test thoroughly** - different browsers, devices, screen sizes
5. **Update documentation** - README, API docs, code comments

## Code Review Process

All submissions require review. We look for:

- **Functionality**: Does the code work as intended?
- **Code quality**: Is it readable, maintainable, and follows best practices?
- **Testing**: Are there appropriate tests?
- **Documentation**: Is the code well-documented?
- **Performance**: Does it impact app performance?
- **Accessibility**: Does it maintain or improve accessibility?

## Getting Help

- **GitHub Discussions**: For questions and general discussion
- **Issues**: For bug reports and feature requests
- **Pull Requests**: For code contributions

## Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes for significant contributions
- GitHub contributor graphs

Thank you for contributing to the Breathwork Pattern Generator! 🙏

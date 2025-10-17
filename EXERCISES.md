# Python Learning Exercises

Welcome to the Breathy Python Learning Starter! This repository is designed to help you learn Python through hands-on exercises with a real-world application. Each exercise builds upon the previous ones, taking you from beginner to intermediate Python developer.

## 🎯 Learning Path

The exercises are organized by difficulty and learning objectives. Start with the basics and work your way up to more advanced concepts.

## 📚 Exercise List

### Beginner Level

#### 1. **Add Database Integration**
**Difficulty**: ⭐⭐  
**Estimated Time**: 2-3 hours  
**Learning Objectives**: Database setup, SQLAlchemy, environment variables

**Description**: Currently, the breathing patterns are stored in a Python file (`patterns.py`). Your task is to move this data to a proper database using SQLAlchemy.

**Tasks**:
- Set up SQLite database with SQLAlchemy
- Create a `Pattern` model with proper relationships
- Migrate existing pattern data from `patterns.py` to the database
- Update API endpoints to use database queries instead of file-based data
- Add database initialization script

**Skills You'll Learn**:
- SQLAlchemy ORM
- Database modeling
- Environment configuration
- Data migration

---

#### 2. **Add Input Validation & Error Handling**
**Difficulty**: ⭐⭐  
**Estimated Time**: 1-2 hours  
**Learning Objectives**: Pydantic validation, HTTP status codes, error handling

**Description**: Improve the API by adding comprehensive input validation and proper error handling.

**Tasks**:
- Add request validation for all endpoints
- Implement proper HTTP status codes (400, 404, 422, 500)
- Create custom exception handlers
- Add input sanitization for pattern IDs
- Implement rate limiting for API endpoints

**Skills You'll Learn**:
- Pydantic validation
- FastAPI exception handling
- HTTP status codes
- Input sanitization

---

#### 3. **Add Logging and Monitoring**
**Difficulty**: ⭐⭐  
**Estimated Time**: 1-2 hours  
**Learning Objectives**: Python logging, application monitoring, debugging

**Description**: Add comprehensive logging and basic monitoring to the application.

**Tasks**:
- Set up structured logging with different levels
- Add request/response logging middleware
- Implement health check endpoint
- Add performance metrics (response time, request count)
- Create log rotation configuration

**Skills You'll Learn**:
- Python logging module
- Middleware development
- Application monitoring
- Debugging techniques

---

### Intermediate Level

#### 4. **Add Unit Tests**
**Difficulty**: ⭐⭐⭐  
**Estimated Time**: 3-4 hours  
**Learning Objectives**: Testing frameworks, test-driven development, mocking

**Description**: Implement comprehensive unit tests for the entire backend application.

**Tasks**:
- Set up pytest testing framework
- Write unit tests for all API endpoints
- Test database operations with test database
- Add integration tests for the complete flow
- Implement test coverage reporting
- Add CI/CD pipeline for automated testing

**Skills You'll Learn**:
- pytest framework
- Test-driven development
- Database testing
- Mocking and fixtures
- CI/CD basics

---

#### 5. **Add User Authentication**
**Difficulty**: ⭐⭐⭐  
**Estimated Time**: 4-5 hours  
**Learning Objectives**: JWT tokens, password hashing, user management

**Description**: Implement user authentication and authorization system.

**Tasks**:
- Create User model with SQLAlchemy
- Implement JWT token-based authentication
- Add password hashing with bcrypt
- Create user registration and login endpoints
- Add protected routes that require authentication
- Implement user session management

**Skills You'll Learn**:
- JWT authentication
- Password security
- User management
- Protected routes
- Session handling

---

#### 6. **Add Data Persistence for User Sessions**
**Difficulty**: ⭐⭐⭐  
**Estimated Time**: 2-3 hours  
**Learning Objectives**: User data management, session tracking, analytics

**Description**: Track user breathing sessions and provide personalized recommendations.

**Tasks**:
- Create Session model to track user breathing exercises
- Add endpoints to save and retrieve user sessions
- Implement session history and statistics
- Add personalized pattern recommendations based on user history
- Create user dashboard with session analytics

**Skills You'll Learn**:
- User data modeling
- Analytics implementation
- Personalization algorithms
- Data relationships

---

### Advanced Level

#### 7. **Add Real-time Features with WebSockets**
**Difficulty**: ⭐⭐⭐⭐  
**Estimated Time**: 4-5 hours  
**Learning Objectives**: WebSockets, real-time communication, async programming

**Description**: Implement real-time features for synchronized breathing sessions.

**Tasks**:
- Set up WebSocket connections with FastAPI
- Implement real-time breathing session sharing
- Add live session monitoring and synchronization
- Create group breathing sessions
- Add real-time notifications and updates

**Skills You'll Learn**:
- WebSocket programming
- Real-time communication
- Async/await patterns
- Event-driven architecture

---

#### 8. **Add Caching and Performance Optimization**
**Difficulty**: ⭐⭐⭐⭐  
**Estimated Time**: 3-4 hours  
**Learning Objectives**: Caching strategies, performance optimization, Redis

**Description**: Optimize application performance with caching and other techniques.

**Tasks**:
- Implement Redis caching for frequently accessed data
- Add response caching for pattern data
- Optimize database queries with proper indexing
- Implement connection pooling
- Add performance monitoring and profiling

**Skills You'll Learn**:
- Redis caching
- Database optimization
- Performance profiling
- Connection pooling

---

#### 9. **Add API Documentation and OpenAPI**
**Difficulty**: ⭐⭐⭐  
**Estimated Time**: 2-3 hours  
**Learning Objectives**: API documentation, OpenAPI specification, developer experience

**Description**: Enhance API documentation and developer experience.

**Tasks**:
- Improve OpenAPI/Swagger documentation
- Add detailed endpoint descriptions and examples
- Create API versioning strategy
- Add interactive API testing interface
- Generate client SDKs for different languages

**Skills You'll Learn**:
- OpenAPI specification
- API versioning
- Developer experience
- SDK generation

---

#### 10. **Add Docker and Deployment**
**Difficulty**: ⭐⭐⭐⭐  
**Estimated Time**: 4-5 hours  
**Learning Objectives**: Containerization, deployment, DevOps basics

**Description**: Containerize the application and prepare it for production deployment.

**Tasks**:
- Create Dockerfile for the backend application
- Set up Docker Compose for local development
- Add environment-specific configurations
- Implement health checks and graceful shutdown
- Deploy to a cloud platform (Heroku, Railway, or AWS)

**Skills You'll Learn**:
- Docker containerization
- Docker Compose
- Environment management
- Cloud deployment
- DevOps fundamentals

---

## 🚀 Getting Started

1. **Fork this repository** to your GitHub account
2. **Clone your fork** locally
3. **Set up the development environment** following the README instructions
4. **Start with Exercise 1** and work through them sequentially
5. **Create a branch** for each exercise (e.g., `exercise-1-database`)
6. **Commit your changes** with descriptive messages
7. **Push your branches** and create pull requests

## 📝 Exercise Guidelines

### Before Starting Each Exercise:
- Read the exercise description thoroughly
- Understand the learning objectives
- Check the current codebase to see what needs to be modified
- Plan your approach before coding

### While Working on Exercises:
- Write clean, readable code
- Add comments explaining complex logic
- Test your changes thoroughly
- Follow Python best practices (PEP 8)
- Use meaningful variable and function names

### After Completing Each Exercise:
- Test all functionality works as expected
- Review your code for improvements
- Update documentation if needed
- Consider what you learned and how it applies to real-world projects

## 🎓 Learning Resources

- **Python Documentation**: https://docs.python.org/3/
- **FastAPI Documentation**: https://fastapi.tiangolo.com/
- **SQLAlchemy Documentation**: https://docs.sqlalchemy.org/
- **Pytest Documentation**: https://docs.pytest.org/
- **Docker Documentation**: https://docs.docker.com/

## 🤝 Getting Help

- Check the [RESOURCES.md](RESOURCES.md) for additional learning materials
- Review the [LEARNING_GUIDE.md](LEARNING_GUIDE.md) for project overview
- Open an issue if you get stuck on a specific exercise
- Join the discussion in the repository's Issues section

## 🏆 Completion Certificate

Once you complete all exercises, you'll have:
- A fully functional breathing pattern API
- Experience with modern Python web development
- Knowledge of databases, testing, authentication, and deployment
- A portfolio project to showcase your skills

Good luck with your Python learning journey! 🐍✨

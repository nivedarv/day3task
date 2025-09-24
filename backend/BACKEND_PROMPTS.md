# EduTech Backend Development Prompts

Use these prompts with Claude, ChatGPT, or any AI coding assistant to create a complete backend for your EduTech platform.

## 🚀 Quick Start Prompt

```
Create a complete Node.js/Express backend for an e-learning platform called EduTech. 

Requirements:
- RESTful API with proper routing
- User authentication (JWT)
- Course management system
- Payment integration (Stripe)
- File upload for course videos/materials
- Email notifications
- Admin dashboard API
- Student progress tracking
- Review and rating system
- Search and filtering
- PostgreSQL database with Prisma ORM

Please provide:
1. Complete project structure
2. All necessary files and code
3. Database schema
4. API documentation
5. Environment variables setup
6. Deployment instructions

Make it production-ready with proper error handling, validation, and security.
```

## 📁 Backend Structure Prompt

```
Create a professional backend folder structure for EduTech platform with these components:

```
backend/
├── src/
│   ├── controllers/          # Route handlers
│   ├── middleware/           # Authentication, validation, etc.
│   ├── models/              # Database models
│   ├── routes/              # API routes
│   ├── services/            # Business logic
│   ├── utils/               # Helper functions
│   ├── config/              # Database, JWT, etc. config
│   └── app.js               # Express app setup
├── uploads/                 # File storage
├── tests/                   # Unit and integration tests
├── prisma/                  # Database schema and migrations
├── .env.example             # Environment variables template
├── package.json
└── README.md
```

Provide complete implementation for each folder with proper separation of concerns.
```

## 🔐 Authentication System Prompt

```
Create a complete authentication system for EduTech with:

Features needed:
- User registration (students, instructors, admins)
- Email verification
- Login with JWT tokens
- Password reset functionality
- Role-based access control (RBAC)
- OAuth integration (Google, GitHub)
- Account management
- Profile management
- Password change
- Account deletion

Include:
- Proper password hashing (bcrypt)
- JWT token management
- Email templates
- Validation middleware
- Security best practices
- Rate limiting
- Account lockout after failed attempts

Provide complete code with proper error handling and validation.
```

## 📚 Course Management Prompt

```
Create a comprehensive course management system for EduTech:

Database Models needed:
- Courses (title, description, price, category, level, etc.)
- Lessons (video_url, content, order, duration)
- Categories
- Enrollments (student-course relationship)
- Progress tracking
- Assignments and quizzes
- Course reviews and ratings

API Endpoints:
- CRUD operations for courses
- Course enrollment system
- Progress tracking
- Search and filter courses
- Course recommendations
- Instructor course management
- Student dashboard data
- Course completion certificates

Include proper validation, error handling, and business logic.
```

## 💳 Payment Integration Prompt

```
Implement Stripe payment integration for EduTech course purchases:

Features needed:
- Course purchase flow
- Subscription plans (monthly/yearly access)
- Payment history
- Refund handling
- Webhook handling for payment events
- Invoice generation
- Multiple payment methods
- Currency support
- Coupon and discount system
- Revenue analytics for admins

Security requirements:
- Secure payment processing
- PCI compliance considerations
- Webhook signature verification
- Error handling and logging
- Transaction monitoring

Provide complete integration with proper error handling and security measures.
```

## 📁 File Management Prompt

```
Create a file upload and management system for:

File Types:
- Course videos (streaming optimized)
- Course materials (PDFs, documents)
- User profile images
- Course thumbnails
- Assignment submissions

Requirements:
- AWS S3 or similar cloud storage
- File validation and security
- Video processing and optimization
- Thumbnail generation
- File size limits
- Virus scanning
- CDN integration for fast delivery
- Organized folder structure
- File cleanup for deleted courses

Include proper error handling, validation, and optimization.
```

## 📊 Analytics & Admin Prompt

```
Create an admin dashboard API with analytics for:

Metrics needed:
- User registration trends
- Course enrollment statistics
- Revenue analytics
- Popular courses
- Student engagement metrics
- Completion rates
- User activity patterns
- Instructor performance
- Platform usage statistics

Admin Features:
- User management (view, edit, delete, ban)
- Course approval system
- Content moderation
- Financial reports
- Platform settings
- Bulk operations
- Export data functionality
- System health monitoring

Provide complete implementation with data visualization ready endpoints.
```

## 📧 Communication System Prompt

```
Implement a communication system for EduTech:

Email System:
- Welcome emails
- Course enrollment confirmations
- Password reset emails
- Certificate delivery
- Marketing newsletters
- Course recommendations
- Reminder emails

Notification System:
- In-app notifications
- Push notifications
- Email notifications
- SMS notifications (optional)
- Notification preferences
- Real-time updates

Discussion Forums:
- Course-specific forums
- Q&A sections
- Student discussions
- Instructor announcements
- Moderation system

Include proper email templates, queue system, and notification management.
```

## 🔍 Search & Recommendation Prompt

```
Create advanced search and recommendation system:

Search Features:
- Full-text search across courses
- Filter by category, level, price, rating
- Sort by relevance, popularity, date
- Auto-suggestions
- Search history
- Advanced filters

Recommendation Engine:
- Personalized course recommendations
- Similar courses suggestions
- Trending courses
- Based on user behavior
- Collaborative filtering
- Content-based filtering

Include:
- Elasticsearch integration (optional)
- Caching for performance
- Analytics tracking
- A/B testing support
- Machine learning integration (basic)
```

## 🧪 Testing & Security Prompt

```
Implement comprehensive testing and security for EduTech backend:

Testing:
- Unit tests for all controllers
- Integration tests for API endpoints
- Database testing with test database
- Authentication testing
- Payment flow testing
- File upload testing
- Performance testing

Security:
- Input validation and sanitization
- SQL injection prevention
- XSS protection
- CSRF protection
- Rate limiting
- API security headers
- Encryption for sensitive data
- Security audit logging
- Vulnerability scanning

Include complete test suite and security checklist.
```

## 🚀 Deployment & DevOps Prompt

```
Create deployment setup for EduTech backend:

Deployment Options:
- Docker containerization
- Kubernetes configuration
- AWS/Digital Ocean deployment
- CI/CD pipeline (GitHub Actions)
- Environment management
- Database migrations
- SSL certificate setup
- Domain configuration

Monitoring:
- Application logging
- Error tracking (Sentry)
- Performance monitoring
- Database monitoring
- Uptime monitoring
- Backup strategies
- Scaling configuration

Provide complete deployment guide with production-ready configuration.
```

## 📱 API Documentation Prompt

```
Generate comprehensive API documentation for EduTech:

Include:
- Complete endpoint documentation
- Request/response examples
- Authentication requirements
- Error response formats
- Rate limiting information
- Postman collection
- OpenAPI/Swagger specification
- SDK examples (optional)
- Integration guides
- Webhook documentation

Format: Professional API documentation with examples for each endpoint.
```

## 💡 Usage Instructions

1. **Start with Quick Start Prompt** - Get the basic backend structure
2. **Add Authentication** - Implement user management
3. **Build Core Features** - Courses, payments, file management
4. **Add Advanced Features** - Search, analytics, communications
5. **Implement Testing** - Ensure code quality
6. **Setup Deployment** - Go live with your platform

## 🔧 Customization Tips

- Replace "EduTech" with your platform name
- Adjust features based on your requirements
- Modify prompts for specific technologies (MongoDB instead of PostgreSQL, etc.)
- Add your specific business logic requirements
- Include your preferred cloud services (AWS, Google Cloud, etc.)

## 📞 Support

Use these prompts iteratively:
1. Start with one prompt
2. Review the generated code
3. Ask for modifications or improvements
4. Move to the next feature
5. Integrate everything together

**Happy coding! 🚀**
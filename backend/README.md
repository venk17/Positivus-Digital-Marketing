# Positivus Backend API

A complete Node.js backend for the Positivus Digital Marketing Agency with authentication, contact forms, and enquiry management.

## Features

- 🔐 JWT-based authentication (signup, login, token verification)
- 📧 Contact form with email notifications
- 🎯 Enquiry forms (Free Proposal, Book Consultation)
- 📨 Automated email service with Nodemailer
- 🛡️ Protected routes and middleware
- 📊 MongoDB integration with Mongoose
- ⚡ Express.js REST API

## Quick Start

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Environment Setup

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/positivus
JWT_SECRET=your-super-secret-jwt-key-here-make-it-long-and-random
JWT_EXPIRES_IN=7d
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASS=your-gmail-app-password
ADMIN_EMAIL=admin@positivus.com
```

### 3. Gmail Setup for Email Service

1. Enable 2-Factor Authentication on your Gmail account
2. Generate an App Password:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate a password for "Mail"
   - Use this password in `EMAIL_PASS`

### 4. Start the Server

```bash
# Development mode with auto-restart
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/verify` - Verify JWT token

### Contact Form
- `POST /api/contact` - Submit contact form (Protected)
- `GET /api/contact` - Get all contacts (Protected)

### Enquiries
- `POST /api/enquiry` - Submit enquiry (Free Proposal/Book Consultation) (Protected)
- `GET /api/enquiry` - Get all enquiries (Protected)

## Database Models

### User Model
- `name` (required, min 2 chars)
- `email` (required, unique, validated)
- `password` (required, min 6 chars, hashed)
- `timestamps`

### Contact Model
- `name` (required, min 2 chars)
- `email` (required, validated)
- `message` (required, min 10 chars)
- `type` ('Say Hi' | 'Get a Quote')
- `status` ('new' | 'read' | 'replied')
- `timestamps`

### Enquiry Model
- `name` (required, min 2 chars)
- `email` (required, validated)
- `message` (required, min 10 chars)
- `type` ('Free Proposal' | 'Book Consultation' | 'Other')
- `status` ('new' | 'contacted' | 'completed')
- `priority` ('low' | 'medium' | 'high')
- `timestamps`

## Email Templates

The system sends beautiful HTML emails for:

✅ **User Welcome** - When users sign up
✅ **Contact Confirmation** - When contact form is submitted
✅ **Admin Notifications** - When new forms are submitted
✅ **Enquiry Confirmation** - For consultation requests

## Security Features

- 🔐 Password hashing with bcryptjs
- 🎫 JWT token-based authentication
- 🛡️ Protected routes middleware
- ✅ Input validation and sanitization
- 🚫 Password exclusion from API responses
- 🔒 CORS enabled for frontend integration

## Production Deployment

1. Set `NODE_ENV=production`
2. Use a proper MongoDB connection string
3. Set strong JWT secrets
4. Configure proper email credentials
5. Set up process manager (PM2)

```bash
# Install PM2
npm install -g pm2

# Start with PM2
pm2 start server.js --name "positivus-backend"
```

## Troubleshooting

**MongoDB Connection Issues:**
- Ensure MongoDB is running
- Check connection string format
- Verify network connectivity

**Email Not Sending:**
- Verify Gmail App Password
- Check 2FA is enabled
- Ensure correct email in .env

**Authentication Errors:**
- Verify JWT_SECRET is set
- Check token format in requests
- Ensure user exists in database

## Example API Usage

### Register User
```javascript
POST /api/auth/signup
{
  "name": "John Doe",
  "email": "john@example.com", 
  "password": "securepass123"
}
```

### Submit Contact Form
```javascript
POST /api/contact
Headers: { Authorization: "Bearer <token>" }
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "I need help with SEO",
  "type": "Get a Quote"
}
```

### Submit Enquiry
```javascript
POST /api/enquiry
Headers: { Authorization: "Bearer <token>" }
{
  "name": "John Doe", 
  "email": "john@example.com",
  "message": "I want a free proposal for my business",
  "type": "Free Proposal"
}
```

## Support

For questions or issues, contact the development team or check the API documentation.
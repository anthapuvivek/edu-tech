# EduTrack AI - School Management System

A comprehensive school management system with AI-powered insights, real-time tracking, and seamless communication between students, teachers, and parents.

## 🚀 Features

### Core Functionality
- **Academic Tracking**: Grade management, report cards, and performance analytics
- **Attendance Management**: Real-time attendance tracking and notifications
- **Bus Tracking**: GPS-based bus location and route management
- **Event Calendar**: School events, holidays, and important dates
- **Parent Communication**: Direct messaging and progress updates
- **Demo Booking System**: Request personalized demonstrations

### User Roles
- **Students**: Access grades, assignments, schedules, and study materials
- **Teachers**: Manage classes, grade assignments, track student progress
- **Parents**: Monitor child's progress, receive notifications, track attendance
- **Administration**: School-wide analytics, staff management, system oversight

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Radix UI** components with shadcn/ui
- **React Hook Form** for form management
- **Zod** for validation
- **Lucide React** for icons

### Backend
- **Node.js** with Express.js
- **MySQL** database
- **CORS** for cross-origin requests
- **Helmet** for security
- **Rate limiting** for API protection

## 📋 Prerequisites

- Node.js (v14 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

## 🚀 Quick Start

### Option 1: Automated Setup (Recommended)

**Windows:**
```bash
start-dev.bat
```

**Linux/Mac:**
```bash
chmod +x start-dev.sh
./start-dev.sh
```

### Option 2: Manual Setup

1. **Clone the repository:**
```bash
git clone <repository-url>
cd edu-track-ai-main
```

2. **Set up the database:**
```sql
CREATE DATABASE school_demo;
```

3. **Start the backend:**
```bash
cd backend
npm install
npm run dev
```

4. **Start the frontend (in a new terminal):**
```bash
cd frontend
npm install
npm run dev
```

## 🗄️ Database Configuration

The system uses MySQL with the following configuration:
- **Host**: localhost
- **User**: root
- **Password**: vivek
- **Database**: school_demo
- **Port**: 3306

Update the configuration in `backend/config.js` if needed.

## 📡 API Endpoints

### Demo Booking
- `POST /api/demo-booking` - Submit a demo booking request
- `GET /api/demo-bookings` - Retrieve all demo bookings (admin)
- `PUT /api/demo-booking/:id/status` - Update booking status

### Health Check
- `GET /api/health` - Server status

## 🎯 Demo Booking System

The demo booking system allows potential customers to:
1. Fill out a comprehensive form with personal and school information
2. Select preferred demo date and time
3. Submit requests that are stored in the MySQL database
4. Receive confirmation and follow-up from the school

### Demo Form Fields
- Personal Information (Name, Email, Phone, Position)
- School Information (School Name)
- Scheduling (Preferred Date & Time)
- Additional Information (Message/Questions)

## 🎨 UI Components

The frontend includes a modern, responsive design with:
- **Hero Section**: Main landing area with demo booking CTA
- **Modules Section**: Feature showcase
- **Community Section**: User testimonials and social proof
- **Login Section**: Role-based access information
- **Demo Modal**: Comprehensive booking form

## 🔧 Development

### Frontend Development
```bash
cd frontend
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Backend Development
```bash
cd backend
npm run dev          # Start with nodemon
npm start           # Start production server
```

## 📁 Project Structure

```
edu-track-ai-main/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── layout/      # Header, Footer
│   │   │   ├── sections/    # Page sections
│   │   │   └── ui/          # shadcn/ui components
│   │   ├── hooks/           # Custom React hooks
│   │   ├── lib/             # Utility functions
│   │   └── pages/           # Page components
│   └── public/              # Static assets
├── backend/                 # Node.js backend
│   ├── config.js           # Database configuration
│   ├── database.js         # MySQL connection setup
│   ├── server.js           # Express server
│   └── package.json        # Backend dependencies
└── README.md               # This file
```

## 🔒 Security Features

- **Input Validation**: Comprehensive form validation
- **Rate Limiting**: API protection against abuse
- **CORS Configuration**: Secure cross-origin requests
- **Helmet.js**: Security headers
- **SQL Injection Protection**: Parameterized queries

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy dist/ folder
```

### Backend (Railway/Heroku/DigitalOcean)
```bash
cd backend
# Set environment variables
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team

## 🎉 Acknowledgments

- Built with modern web technologies
- UI components from shadcn/ui
- Icons from Lucide React
- Styling with Tailwind CSS

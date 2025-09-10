# EduTrack AI Backend

Backend API for the Education Tracking System with demo booking functionality.

## Features

- Demo booking requests with MySQL storage
- RESTful API endpoints
- Input validation and error handling
- CORS support for frontend integration
- Rate limiting for security
- MySQL database integration

## Prerequisites

- Node.js (v14 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

## Database Setup

1. Create a MySQL database named `school_demo`:
```sql
CREATE DATABASE school_demo;
```

2. The application will automatically create the `demo_bookings` table on startup.

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Update the database configuration in `config.js` if needed:
```javascript
module.exports = {
  database: {
    host: 'localhost',
    user: 'root',
    password: 'vivek',
    database: 'school_demo',
    port: 3306
  },
  server: {
    port: process.env.PORT || 5000
  }
};
```

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Health Check
- **GET** `/api/health`
- Returns server status

### Demo Booking
- **POST** `/api/demo-booking`
- Submit a demo booking request
- **Body:**
```json
{
  "name": "John Doe",
  "email": "john@school.com",
  "phone": "+1234567890",
  "schoolName": "Example School",
  "position": "Principal",
  "preferredDate": "2024-01-15",
  "preferredTime": "10:00",
  "message": "Interested in learning more about the system"
}
```

- **GET** `/api/demo-bookings`
- Retrieve all demo bookings (for admin purposes)

- **PUT** `/api/demo-booking/:id/status`
- Update booking status
- **Body:**
```json
{
  "status": "confirmed"
}
```

## Database Schema

### demo_bookings table
```sql
CREATE TABLE demo_bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  school_name VARCHAR(255),
  position VARCHAR(100),
  preferred_date DATE,
  preferred_time TIME,
  message TEXT,
  status ENUM('pending', 'confirmed', 'cancelled') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Environment Variables

Create a `.env` file in the backend directory:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=vivek
DB_NAME=school_demo
DB_PORT=3306
PORT=5000
NODE_ENV=development
```

## Security Features

- Helmet.js for security headers
- Rate limiting (100 requests per 15 minutes per IP)
- Input validation and sanitization
- CORS configuration for frontend domains

## Error Handling

The API includes comprehensive error handling:
- Validation errors (400)
- Not found errors (404)
- Server errors (500)
- Rate limit exceeded (429)

## Testing

Test the API endpoints using tools like Postman or curl:

```bash
# Health check
curl http://localhost:5000/api/health

# Submit demo booking
curl -X POST http://localhost:5000/api/demo-booking \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "+1234567890",
    "schoolName": "Test School"
  }'
```

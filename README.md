# Gym Membership Management System

A full-stack gym membership management system with React frontend and Spring Boot backend.

## Project Structure

```
gym-management/
├── backend/          # Spring Boot application
├── frontend/          # React application
└── database/         # SQL schema
```

## Prerequisites

- **Backend:**
  - Java 17+
  - Maven 3.8+
  - MySQL 8.0+

- **Frontend:**
  - Node.js 18+
  - npm or yarn

## Database Setup

1. Install MySQL if not already installed
2. Create database:
   ```sql
   CREATE DATABASE gym_db;
   ```
3. Or just run the application - it will create the database automatically

Update `application.properties` with your MySQL credentials:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/gym_db?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=root
```

## Backend Setup

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

The backend will run on `http://localhost:8080`

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/members` | Add new member |
| GET | `/api/members` | Get all members |
| GET | `/api/members/{id}` | Get member by ID |
| PUT | `/api/members/{id}` | Update member |
| DELETE | `/api/members/{id}` | Delete member |
| GET | `/api/members/search?query=` | Search members |
| GET | `/api/members/stats` | Get dashboard stats |

## Sample API Requests

### Add Member
```json
POST /api/members
{
  "fullName": "John Doe",
  "phoneNumber": "9876543210",
  "email": "john@example.com",
  "age": 25,
  "gender": "Male",
  "address": "123 Main St",
  "membershipPlan": "1 Year",
  "startDate": "2026-01-01",
  "amountPaid": 12000,
  "paymentStatus": "PAID",
  "paymentMethod": "UPI"
}
```

### Search Members
```
GET /api/members/search?query=john
```

### Get Stats
```
GET /api/members/stats
```

## Features

- **Dashboard:** View total members, active, expired, expiring soon counts, and revenue
- **Members:** Full CRUD operations with search functionality
- **Status:** Auto-calculated membership status (ACTIVE/EXPIRED/EXPIRING_SOON)
- **Validation:** Phone number format, required fields validation
- **UI:** Clean interface with status badges (green=active, red=expired, orange=expiring soon)
<<<<<<< HEAD
# Job Portal Website

A responsive, full-stack job listing platform connecting job seekers with employers. Built with Node.js, Express, MongoDB, and vanilla JavaScript with responsive design.

## Features

### 1. User Authentication
- User registration and login with secure password hashing (bcrypt)
- JWT token-based authentication
- Support for both job seekers and employers
- Session management with localStorage

### 2. Profile Management
- Job seeker profiles with resume upload capability
- Employer profiles with company information
- Easy-to-update user profiles through dashboard
- Personal information and contact details

### 3. Job Listings
- Employers can create, edit, and delete job postings
- Detailed job information including:
  - Job title, description, responsibilities
  - Required qualifications
  - Job type (Full-time, Part-time, Contract, Internship, Freelance)
  - Location and salary range
  - Experience level requirements

### 4. Job Search & Filtering
- Advanced search functionality with multiple filters
- Search by:
  - Keywords (job title, description, company)
  - Location
  - Job type
  - Experience level
  - Salary range
- Real-time filter results

### 5. Job Application System
- Job seekers can apply for jobs with cover letters
- One application per job per user (prevents duplicates)
- Employers can view all applications
- Application status tracking:
  - Pending
  - Reviewed
  - Shortlisted
  - Rejected
  - Accepted

### 6. Dashboard
- **Job Seeker Dashboard:**
  - Track all applied jobs
  - Update profile and resume
  - View application statuses
  - Browse available jobs

- **Employer Dashboard:**
  - Post new jobs
  - Manage existing job listings
  - View all received applications
  - Update candidate statuses
  - Track application counts

### 7. Responsive Design
- Mobile-first responsive design
- Works seamlessly on desktop, tablet, and mobile devices
- Smooth user experience across all screen sizes

### 8. Security
- Secure password storage with bcrypt
- JWT token-based authentication
- Password validation
- Email validation
- Protected API endpoints

## Tech Stack

**Frontend:**
- HTML5
- CSS3 (Responsive Design)
- Vanilla JavaScript (ES6+)

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose (ODM)
- JWT (Authentication)
- bcryptjs (Password Hashing)

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Steps

1. **Clone or extract the project:**
   ```bash
   cd job-portal-website
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create .env file:**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables:**
   Edit `.env` file:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/job-portal
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   NODE_ENV=development
   ```

5. **Start MongoDB:**
   ```bash
   # On Windows
   mongod
   
   # On macOS/Linux
   mongod
   ```

6. **Run the server:**
   ```bash
   # Development mode with auto-reload
   npm run dev
   
   # Production mode
   npm start
   ```

7. **Open in browser:**
   ```
   http://localhost:5000
   ```

## Project Structure

```
job-portal-website/
├── public/
│   ├── css/
│   │   └── styles.css          # Responsive styling
│   ├── js/
│   │   ├── main.js             # Homepage functionality
│   │   ├── auth.js             # Auth utilities
│   │   ├── dashboard.js        # Dashboard functionality
│   │   └── job-details.js      # Job details page
│   ├── images/
│   ├── index.html              # Homepage
│   ├── login.html              # Login page
│   ├── register.html           # Registration page
│   ├── dashboard.html          # User dashboard
│   └── job-details.html        # Job details page
├── src/
│   ├── models/
│   │   ├── User.js             # User schema
│   │   ├── Job.js              # Job listing schema
│   │   └── Application.js      # Application schema
│   ├── controllers/
│   │   ├── authController.js   # Auth logic
│   │   ├── userController.js   # User logic
│   │   ├── jobController.js    # Job listing logic
│   │   └── applicationController.js # Application logic
│   ├── routes/
│   │   ├── authRoutes.js       # Auth endpoints
│   │   ├── userRoutes.js       # User endpoints
│   │   ├── jobRoutes.js        # Job endpoints
│   │   └── applicationRoutes.js # Application endpoints
│   └── middleware/
│       └── auth.js             # JWT authentication
├── server.js                   # Main server file
├── package.json                # Dependencies
├── .env.example                # Environment variables template
└── README.md                   # This file
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Users
- `GET /api/users/profile` - Get user profile (Authenticated)
- `PUT /api/users/profile` - Update profile (Authenticated)
- `GET /api/users/employers` - Get all employers

### Jobs
- `POST /api/jobs` - Create job listing (Employer)
- `GET /api/jobs` - Get all jobs with filters
- `GET /api/jobs/:id` - Get single job details
- `PUT /api/jobs/:id` - Update job (Employer)
- `DELETE /api/jobs/:id` - Delete job (Employer)
- `GET /api/jobs/employer/jobs` - Get employer's jobs

### Applications
- `POST /api/applications` - Create application
- `GET /api/applications/seeker/applications` - Get job seeker's applications
- `GET /api/applications/employer/applications` - Get employer's applications
- `GET /api/applications/:id` - Get single application
- `PUT /api/applications/:id/status` - Update application status



## Contributing

Contributions are welcome! Feel free to modify and improve the project.

## License

This project is open source and available under the MIT License.

---

**Built with ❤️ for learning and development**
=======
# job-portal-project
>>>>>>> d02fd0d80bb207fa1cccadb25fd724c8cf8c70d1

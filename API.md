# API Documentation

## Base URL

```
http://localhost:5000/api
```

## Authentication

Include token in header:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

## Endpoints

### AUTH ENDPOINTS

#### Register User
```
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "userType": "jobSeeker",  // or "employer"
  "phone": "123-456-7890"
}

Response:
{
  "message": "User registered successfully",
  "token": "eyJhbGc...",
  "user": {
    "id": "userId",
    "name": "John Doe",
    "email": "john@example.com",
    "userType": "jobSeeker"
  }
}
```

#### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "message": "Login successful",
  "token": "eyJhbGc...",
  "user": {
    "id": "userId",
    "name": "John Doe",
    "email": "john@example.com",
    "userType": "jobSeeker"
  }
}
```

#### Logout
```
POST /auth/logout

Response:
{
  "message": "Logout successful"
}
```

---

### USER ENDPOINTS

#### Get Profile
```
GET /users/profile
Authorization: Bearer TOKEN

Response:
{
  "_id": "userId",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "123-456-7890",
  "location": "New York",
  "bio": "Experienced developer",
  "resume": "https://...",
  "userType": "jobSeeker",
  "companyName": null,
  "createdAt": "2024-01-15T10:30:00Z"
}
```

#### Update Profile
```
PUT /users/profile
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "name": "Jane Doe",
  "phone": "987-654-3210",
  "location": "San Francisco",
  "bio": "Full-stack developer",
  "resume": "https://...",
  "companyName": "Tech Corp",  // for employers
  "companyWebsite": "https://techcorp.com",
  "companyDescription": "Tech company"
}

Response:
{
  "message": "Profile updated successfully",
  "user": { /* updated user object */ }
}
```

#### Get All Employers
```
GET /users/employers

Response:
[
  {
    "_id": "employerId",
    "name": "Company Name",
    "email": "company@example.com",
    "companyName": "Tech Corp",
    "companyWebsite": "https://techcorp.com",
    "location": "New York",
    "userType": "employer"
  },
  ...
]
```

---

### JOB ENDPOINTS

#### Create Job (Employer Only)
```
POST /jobs
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "title": "Senior Developer",
  "description": "We are looking for...",
  "responsibilities": "Lead development...",
  "qualifications": "5+ years of experience",
  "jobType": "Full-time",
  "location": "New York, NY",
  "salaryMin": 100000,
  "salaryMax": 150000,
  "industry": "Technology",
  "experience": "Senior",
  "deadline": "2024-12-31"
}

Response:
{
  "message": "Job listing created successfully",
  "job": {
    "_id": "jobId",
    "title": "Senior Developer",
    "companyId": "employerId",
    "companyName": "Tech Corp",
    "applicationsCount": 0,
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

#### Get All Jobs
```
GET /jobs?jobType=Full-time&location=New York&keyword=developer&salary-min=80000&salaryMax=200000&experience=Senior

Query Parameters:
- jobType: Full-time, Part-time, Contract, Internship, Freelance
- location: Search by location
- keyword: Search in title, description, company
- salaryMin: Minimum salary
- salaryMax: Maximum salary
- experience: Entry Level, Mid Level, Senior, Not Specified

Response:
[
  {
    "_id": "jobId",
    "title": "Senior Developer",
    "description": "Job description",
    "companyName": "Tech Corp",
    "location": "New York",
    "jobType": "Full-time",
    "salaryMin": 100000,
    "salaryMax": 150000,
    "experience": "Senior",
    "applicationsCount": 5,
    "postedDate": "2024-01-15T10:30:00Z"
  },
  ...
]
```

#### Get Single Job
```
GET /jobs/:id

Response:
{
  "_id": "jobId",
  "title": "Senior Developer",
  "description": "Full job details...",
  "responsibilities": "...",
  "qualifications": "...",
  "jobType": "Full-time",
  "location": "New York",
  "salaryMin": 100000,
  "salaryMax": 150000,
  "companyId": "employerId",
  "companyName": "Tech Corp",
  "experience": "Senior",
  "applicationsCount": 5,
  "isActive": true
}
```

#### Update Job (Employer Only)
```
PUT /jobs/:id
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "title": "Senior Developer (Updated)",
  "salaryMin": 110000,
  "salaryMax": 160000
  // Include only fields you want to update
}

Response:
{
  "message": "Job updated successfully",
  "job": { /* updated job */ }
}
```

#### Delete Job (Employer Only)
```
DELETE /jobs/:id
Authorization: Bearer TOKEN

Response:
{
  "message": "Job deleted successfully"
}
```

#### Get Employer Jobs
```
GET /jobs/employer/jobs
Authorization: Bearer TOKEN

Response:
[
  {
    "_id": "jobId",
    "title": "Senior Developer",
    "location": "New York",
    "jobType": "Full-time",
    "applicationsCount": 5
  },
  ...
]
```

---

### APPLICATION ENDPOINTS

#### Create Application (Job Seeker Only)
```
POST /applications
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "jobId": "jobId",
  "coverLetter": "I am interested in this position because..."
}

Response:
{
  "message": "Application submitted successfully",
  "application": {
    "_id": "applicationId",
    "jobId": "jobId",
    "jobSeekerId": "seekerId",
    "jobTitle": "Senior Developer",
    "companyName": "Tech Corp",
    "applicantName": "John Doe",
    "status": "pending",
    "applicationDate": "2024-01-15T10:30:00Z"
  }
}
```

#### Get Job Seeker Applications
```
GET /applications/seeker/applications
Authorization: Bearer TOKEN

Response:
[
  {
    "_id": "applicationId",
    "jobTitle": "Senior Developer",
    "companyName": "Tech Corp",
    "status": "pending",
    "applicationDate": "2024-01-15T10:30:00Z"
  },
  ...
]
```

#### Get Employer Applications
```
GET /applications/employer/applications
Authorization: Bearer TOKEN

Response:
[
  {
    "_id": "applicationId",
    "jobTitle": "Senior Developer",
    "applicantName": "John Doe",
    "applicantEmail": "john@example.com",
    "status": "pending",
    "applicationDate": "2024-01-15T10:30:00Z"
  },
  ...
]
```

#### Get Single Application
```
GET /applications/:id
Authorization: Bearer TOKEN

Response:
{
  "_id": "applicationId",
  "jobId": "jobId",
  "jobSeekerId": "seekerId",
  "employerId": "employerId",
  "jobTitle": "Senior Developer",
  "companyName": "Tech Corp",
  "applicantName": "John Doe",
  "applicantEmail": "john@example.com",
  "coverLetter": "Cover letter text...",
  "resume": "https://...",
  "status": "pending",
  "applicationDate": "2024-01-15T10:30:00Z"
}
```

#### Update Application Status (Employer Only)
```
PUT /applications/:id/status
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "status": "shortlisted"  // pending, reviewed, shortlisted, rejected, accepted
}

Response:
{
  "message": "Application status updated",
  "application": { /* updated application */ }
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Validation error message",
  "errors": [
    { "msg": "Email is required" }
  ]
}
```

### 401 Unauthorized
```json
{
  "message": "Invalid credentials"
}
```

### 403 Forbidden
```json
{
  "message": "Not authorized to perform this action"
}
```

### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 Server Error
```json
{
  "message": "Server error",
  "error": "Error details"
}
```

---

## Rate Limiting

Currently no rate limiting implemented. Recommended to add in production.

## Version

API Version: 1.0.0

## Testing with cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"123456","userType":"jobSeeker"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"123456"}'

# Get Profile
curl -X GET http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer YOUR_TOKEN"

# Get All Jobs
curl -X GET http://localhost:5000/api/jobs
```

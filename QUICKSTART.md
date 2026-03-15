# Quick Start Guide

## For Beginners

### Step 1: Download & Setup

1. Open terminal/command prompt
2. Navigate to the job-portal-website folder
3. Run: `npm install`

### Step 2: Database Setup

**Option A: Use MongoDB Cloud (Recommended for beginners)**

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Create a database user
5. Click "Connect" and copy the connection string
6. Create a `.env` file in the project root:

```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/job-portal?retryWrites=true&w=majority
JWT_SECRET=my_super_secret_key_change_this_later
NODE_ENV=development
```

**Option B: Use MongoDB Locally (Development only)**

1. Download MongoDB from https://www.mongodb.com/try/download/community
2. Install and start MongoDB
3. Create `.env` file:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/job-portal
JWT_SECRET=my_super_secret_key_change_this_later
NODE_ENV=development
```

### Step 3: Run the Project

```bash
# For development (with auto-reload):
npm run dev

# Or for production mode:
npm start
```

### Step 4: Open in Browser

Go to: `http://localhost:5000`

## Testing the Application

### Create Employer Account

1. Click "Register"
2. Fill in details
3. Select "Employer" as user type
4. Click "Register"
5. You're now in the Employer Dashboard

### Post a Job

1. In dashboard, click "Post Job" tab
2. Fill in job details:
   - Job Title: "Senior Developer"
   - Description: Write something about the role
   - Qualifications: "5+ years experience"
   - Job Type: "Full-time"
   - Location: "New York"
   - Salary: 100000 - 150000
3. Click "Post Job"

### Create Job Seeker Account

1. Logout (click Logout button)
2. Go back to homepage
3. Register new account
4. Select "Job Seeker" as user type
5. You're now in the Job Seeker Dashboard

### Apply for a Job

1. In home page, you'll see posted jobs
2. Click "View Details" on a job
3. Click "Apply Now"
4. Write a cover letter
5. Submit

### View Applications (as Employer)

1. Logout and login as employer
2. Go to "Candidates" tab
3. You'll see all applications
4. Change status (Pending, Reviewed, Shortlisted, etc.)

## File Structure Overview

```
job-portal-website/
├── server.js                    ← Main file, start here
├── package.json                 ← All dependencies
├── .env                         ← Your configuration (don't share!)
│
├── public/                      ← Frontend files (what users see)
│   ├── index.html              ← Homepage
│   ├── login.html              ← Login page
│   ├── register.html           ← Registration page
│   ├── dashboard.html          ← User dashboard
│   ├── job-details.html        ← Job details page
│   ├── css/styles.css          ← All styling
│   └── js/                     ← JavaScript files
│
└── src/                         ← Backend files (server logic)
    ├── models/                 ← Database schemas
    ├── routes/                 ← API endpoints
    ├── controllers/            ← Business logic
    └── middleware/             ← Authentication
```

## Customization

### Change Brand Name

1. Open `public/index.html`
2. Change `<h1>JobPortal</h1>` to your name
3. Open `public/css/styles.css`
4. Change colors in `:root` section (--primary-color, etc.)

### Add Your Logo

1. Put logo image in `public/images/`
2. In HTML files, add: `<img src="images/logo.png">`

### Change Colors

Open `public/css/styles.css` and modify:

```css
:root {
    --primary-color: #2563eb;        ← Main blue color
    --secondary-color: #1e40af;      ← Darker blue
    --success-color: #10b981;        ← Green
    --danger-color: #ef4444;         ← Red
}
```

## Common Issues & Solutions

### "Cannot find module 'express'"

**Solution:** Run `npm install`

### "MongoDB connection failed"

**Solution:** 
- Check if MongoDB is running
- Verify MONGODB_URI in .env
- Check internet connection (if using cloud)

### "Port 5000 already in use"

**Solution:** Change PORT in .env to 5001 or 5002

### "JavaScript not working"

**Solution:**
- Clear browser cache (Ctrl+F5)
- Check browser console for errors (F12)
- Make sure server is running

## Next Steps

1. ✅ Server is running
2. ✅ Database is connected
3. ✅ Create test accounts (employer + job seeker)
4. ✅ Post a job and apply for it
5. ✅ Customize colors and branding
6. ✅ Explore and enjoy!

## Need Help?

- Check console for errors (F12 in browser)
- Check server logs in terminal
- Read README.md for full documentation
- Check VERIFICATION.md for troubleshooting

---

Happy coding! 🚀

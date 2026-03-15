# Setup Verification Checklist

Follow this checklist to ensure everything is set up correctly:

## Pre-Setup ✓

- [ ] Node.js installed (v14 or higher) - Check: `node --version`
- [ ] npm installed - Check: `npm --version`
- [ ] Git installed (optional) - Check: `git --version`
- [ ] MongoDB account (Atlas) OR local MongoDB installed

## Installation ✓

- [ ] Project downloaded/extracted
- [ ] Opened command prompt in project folder
- [ ] Ran `npm install` successfully
- [ ] No installation errors in console

## Configuration ✓

- [ ] Created `.env` file in project root
- [ ] Added `MONGODB_URI` to `.env`
- [ ] Added `JWT_SECRET` to `.env` (any string, 32+ chars recommended)
- [ ] Added `PORT=5000` to `.env`
- [ ] Added `NODE_ENV=development` to `.env`

## Database ✓

- [ ] MongoDB is running (local or cloud)
- [ ] `MONGODB_URI` is correct
- [ ] Can connect to database
- [ ] No authentication errors

## Server ✓

- [ ] Ran `npm run dev` or `npm start`
- [ ] Server shows "Server running on http://localhost:5000"
- [ ] Server shows "MongoDB connected successfully"
- [ ] No errors in terminal

## Frontend ✓

- [ ] Opened http://localhost:5000 in browser
- [ ] Homepage loads correctly
- [ ] Can navigate between pages
- [ ] No JavaScript errors (check F12 console)

## Registration & Login ✓

- [ ] Can register new user as Job Seeker
- [ ] Can register new user as Employer
- [ ] Registered users can login
- [ ] After login, redirected to dashboard
- [ ] Dashboard loads with user data

## Job Posting (Employer) ✓

- [ ] Logged in as Employer
- [ ] Can access "Post Job" tab
- [ ] Can fill and submit job form
- [ ] Job appears in job listings
- [ ] Job appears in employer's "Job Listings" tab

## Job Application (Job Seeker) ✓

- [ ] Logged in as Job Seeker
- [ ] Can view posted jobs on homepage
- [ ] Can click job details
- [ ] Can submit application with cover letter
- [ ] Application appears in "Applications" tab
- [ ] Status shows "pending"

## Profile Management ✓

- [ ] Can update profile information
- [ ] Profile changes are saved
- [ ] Job seekers can add resume link
- [ ] Employers can add company info

## Responsive Design ✓

- [ ] Tested on desktop (works)
- [ ] Tested on tablet (F12 → Mobile view)
- [ ] Tested on mobile (appears correctly)
- [ ] All buttons are clickable
- [ ] Text is readable on small screens

## Common Tasks ✓

- [ ] Can search jobs by keyword
- [ ] Can filter by job type
- [ ] Can filter by location
- [ ] Can filter by salary
- [ ] Results update instantly

## Employer Features ✓

- [ ] Can view all received applications
- [ ] Can change application status
- [ ] Can see candidate information
- [ ] Can delete job postings

## Job Seeker Features ✓

- [ ] Can view all personal applications
- [ ] Can see application status
- [ ] Can update profile
- [ ] Can view job details
- [ ] Can apply for jobs

## API Testing ✓

- [ ] All endpoints respond (check API.md)
- [ ] Authentication works (JWT tokens)
- [ ] Data is saved in database
- [ ] Errors are handled properly

## Ready for Deployment ✓

- [ ] No console errors on page load
- [ ] No network errors (F12 → Network)
- [ ] All features working as expected
- [ ] Database connection stable
- [ ] Ready to deploy (see DEPLOYMENT.md)

---

## Troubleshooting

### Issue: "Cannot find module"
```
Solution: npm install
```

### Issue: MongoDB Connection Error
```
Solution: 
- Check MONGODB_URI in .env
- Verify database credentials
- Check internet connection (for cloud DB)
```

### Issue: Port 5000 Already in Use
```
Solution: Change PORT in .env to 5001, 5002, etc.
```

### Issue: Blank Pages or CSS Not Loading
```
Solution: 
- Clear browser cache (Ctrl+F5)
- Check browser console (F12)
- Verify server is running
```

### Issue: Authentication Failures
```
Solution:
- Check JWT_SECRET in .env
- Clear localStorage (F12 → Application)
- Re-login
```

## Quick Verification Script

Run these commands to verify setup:

```bash
# Check Node.js
node --version

# Check npm
npm --version

# Check if dependencies installed
npm list --depth=0

# Check if .env file exists
# Windows: dir | findstr .env
# Mac/Linux: ls -la | grep .env

# Test MongoDB connection
# (Add debug code to server.js temporarily)
```

## Performance Checks

After verification:

1. **Page Load Time**: Should be < 2 seconds
2. **Database Queries**: Should be < 100ms
3. **API Response**: Should be < 500ms
4. **File Size**: CSS (~50KB), JS (~20KB)

---

## Success! 🎉

If all items are checked, your Job Portal is ready to use!

Next steps:
1. Customize colors and branding (optional)
2. Add more features (optional)
3. Share with others

---

For questions or issues, check README.md or QUICKSTART.md

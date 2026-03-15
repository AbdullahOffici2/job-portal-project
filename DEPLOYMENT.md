# Deployment Guide

This guide provides step-by-step instructions for deploying the Job Portal website to various platforms.

## Quick Start

### Local Development

```bash
# 1. Install dependencies
npm install

# 2. Create .env file
cp .env.example .env

# 3. Update .env with your MongoDB URI
# MONGODB_URI=mongodb://localhost:27017/job-portal

# 4. Start MongoDB
mongod

# 5. Run development server
npm run dev

# 6. Open browser
# http://localhost:5000
```

## Deployment Platforms

### 1. Heroku (Easiest for Beginners)

**Pros:** Free tier available, easy deployment, automatic scaling

**Steps:**

1. **Install Heroku CLI:**
   - Download from https://devcenter.heroku.com/articles/heroku-cli

2. **Login:**
   ```bash
   heroku login
   ```

3. **Create app:**
   ```bash
   heroku create job-portal-your-name
   ```

4. **Set up MongoDB Atlas (Free Cloud Database):**
   - Go to https://www.mongodb.com/cloud/atlas
   - Create free account
   - Create cluster
   - Get connection string

5. **Set environment variables:**
   ```bash
   heroku config:set MONGODB_URI=your_mongodb_connection_string
   heroku config:set JWT_SECRET=your_random_secret_string
   heroku config:set NODE_ENV=production
   ```

6. **Deploy:**
   ```bash
   git push heroku main
   # or
   git push heroku master
   ```

7. **View logs:**
   ```bash
   heroku logs --tail
   ```

8. **Open app:**
   ```bash
   heroku open
   ```

### 2. Vercel (Frontend-focused, use with external API)

**Pros:** Optimized for static sites, very fast, free tier

Note: For full-stack, use Heroku or traditional VPS

### 3. AWS (Scalable, Production-ready)

**Using Elastic Beanstalk:**

1. **Install EB CLI:**
   ```bash
   pip install awsebcli --upgrade --user
   ```

2. **Initialize:**
   ```bash
   eb init -p node.js job-portal --region us-east-1
   ```

3. **Create environment:**
   ```bash
   eb create job-portal-env
   ```

4. **Deploy:**
   ```bash
   eb deploy
   ```

5. **Set environment variables:**
   ```bash
   eb setenv MONGODB_URI=your_uri JWT_SECRET=your_secret
   ```

### 4. DigitalOcean (Affordable, Good Performance)

**Using App Platform:**

1. **Push code to GitHub**

2. **Go to https://www.digitalocean.com/products/app-platform/**

3. **Connect GitHub repository**

4. **Configure environment variables**

5. **Deploy**

**Or Using Droplet (VPS):**

1. **Create Droplet (Ubuntu 20.04)**

2. **SSH into server:**
   ```bash
   ssh root@your_ip
   ```

3. **Install Node.js:**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

4. **Install MongoDB:**
   ```bash
   sudo apt-get install -y mongodb
   ```

5. **Clone project:**
   ```bash
   git clone your-repo-url
   cd job-portal-website
   npm install
   ```

6. **Create .env file:**
   ```bash
   nano .env
   ```

7. **Install PM2:**
   ```bash
   npm install -g pm2
   ```

8. **Start app:**
   ```bash
   pm2 start server.js --name "job-portal"
   pm2 startup
   pm2 save
   ```

9. **Install Nginx:**
   ```bash
   sudo apt-get install nginx
   ```

10. **Configure Nginx:**
    ```bash
    sudo nano /etc/nginx/sites-available/default
    ```
    
    Add:
    ```nginx
    location / {
        proxy_pass http://127.0.0.1:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
    ```

11. **Restart Nginx:**
    ```bash
    sudo systemctl restart nginx
    ```

### 5. Railway (Modern, Easy)

**Steps:**

1. **Push code to GitHub**

2. **Go to https://railway.app/**

3. **Login with GitHub**

4. **New Project**

5. **Deploy from GitHub**

6. **Add MongoDB plugin**

7. **Environment variables automatically configured**

### 6. Docker + Any Docker Host

**Create Dockerfile:**

```dockerfile
FROM node:16-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --only=production

COPY . .

EXPOSE 5000

CMD ["npm", "start"]
```

**Build and run:**

```bash
docker build -t job-portal .
docker run -p 5000:5000 \
  -e MONGODB_URI=your_uri \
  -e JWT_SECRET=your_secret \
  job-portal
```

## Database Setup

### MongoDB Cloud (Recommended for Cloud Deployment)

1. **Go to https://www.mongodb.com/cloud/atlas**

2. **Create account**

3. **Create cluster (free tier available)**

4. **Create database user with username and password**

5. **Get connection string:**
   ```
   mongodb+srv://username:password@cluster.mongodb.net/job-portal?retryWrites=true&w=majority
   ```

6. **Use this as MONGODB_URI in .env**

### Local MongoDB

For development:

```bash
# Windows
Download from https://www.mongodb.com/try/download/community

# macOS
brew install mongodb-community
brew services start mongodb-community

# Linux
sudo apt-get install -y mongodb
sudo systemctl start mongodb
```

## SSL Certificate (HTTPS)

### Using Let's Encrypt (Free)

**For Heroku:** Automatic

**For DigitalOcean/VPS:**

```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot certonly --nginx -d yourdomain.com
sudo systemctl restart nginx
```

## Environment Variables

Always set these in production:

```
PORT=5000
MONGODB_URI=your_database_uri
JWT_SECRET=random_strong_secret_at_least_32_chars_long
NODE_ENV=production
```

## Performance Tips

1. **Enable gzip compression**
2. **Minify CSS and JavaScript**
3. **Use CDN for static assets**
4. **Database indexing**
5. **Caching strategies**
6. **Load balancing**

## Monitoring

### Using PM2 Plus (Free tier)

```bash
pm2 install pm2-auto-pull
pm2 web
```

### Logging

Check logs regularly:

```bash
pm2 logs job-portal
```

## Troubleshooting

**App won't start:**
```bash
# Check logs
heroku logs --tail
pm2 logs
```

**MongoDB connection error:**
- Verify connection string
- Check IP whitelist (Atlas)
- Verify credentials

**Port already in use:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID pid_number /F

# macOS/Linux
lsof -i :5000
kill -9 pid_number
```

## Support

For deployment issues, check:
- Platform documentation
- MongoDB documentation
- Node.js best practices
- GitHub repository issues

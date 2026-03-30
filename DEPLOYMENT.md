# StudentFlow - Deployment Guide

Your app is ready for production! Follow these steps to deploy to Vercel with a cloud database.

## Step 1: Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `studentflow` (or your choice)
3. Description: `Time management software for students`
4. **DO NOT** initialize with README (you already have one)
5. Click "Create repository"

## Step 2: Push Code to GitHub

Copy and paste these commands in your terminal:

```bash
cd /home/robin/coding
git branch -M main
git remote add origin https://github.com/R0b1n773/studentflow.git
git push -u origin main
```

You'll be prompted for authentication. Use your GitHub personal access token:
- Go to [github.com/settings/tokens](https://github.com/settings/tokens)
- Click "Generate new token (classic)"
- Check: `repo` and `gist`
- Copy the token and paste when prompted

## Step 3: Set Up Cloud Database (Railway - Free)

Railway gives you free PostgreSQL database perfect for this project.

1. Go to [railway.app](https://railway.app)
2. Click "Start a New Project"
3. Select "Database" → "PostgreSQL"
4. Railway creates a FREE PostgreSQL database
5. Copy the connection string from the dashboard

Your connection string will look like:
```
postgresql://user:password@host:port/dbname?schema=public
```

## Step 4: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Log in with GitHub"
3. Authorize Vercel to access your GitHub
4. Click "New Project"
5. **Select your `studentflow` repository**
6. Click "Import"

### Configure Environment Variables

When Vercel shows the configuration screen:

1. **Add Environment Variables:**
   - Name: `DATABASE_URL`
   - Value: Paste your Railway PostgreSQL connection string (from Step 3)
   - Click "Add"

2. **Add another variable:**
   - Name: `JWT_SECRET`
   - Value: Generate a random secret:
     ```bash
     openssl rand -base64 32
     ```
   - Click "Add"

3. Click "Deploy"

Vercel will:
- ✅ Build your Next.js app
- ✅ Run database migrations automatically
- ✅ Deploy to a live URL

## Step 5: Verify Deployment

Once deployment completes:
1. You'll get a URL like `https://studentflow-yourname.vercel.app`
2. Visit the URL and test:
   - Create an account at `/auth/register`
   - Login at `/auth/login`
   - Add a schedule
   - Take a note
   - Verify auto-summarization works

## Troubleshooting

**Database connection error?**
- Verify DATABASE_URL is correctly pasted in Vercel settings
- Check Railway dashboard to confirm database is running

**Authentication fails?**
- Make sure JWT_SECRET is set in Vercel environment variables
- Redeploy after adding/updating env variables

**Need to update code?**
```bash
git add -A
git commit -m "Your change description"
git push origin main
```
Vercel auto-deploys on every push!

## Your Live StudentFlow App

Once deployed, your app is live on the web! You can:
- Share the URL with others
- Access it from any device
- Scale to thousands of users

Next steps:
- Add custom domain (optional)
- Enable real-time backups in Railway
- Monitor performance in Vercel dashboard

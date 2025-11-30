# 🚀 Git Deployment Guide - Step by Step

## Step 1: Install Git (5 minutes)

### Download & Install Git:

1. **Download Git for Windows:**

   - Visit: https://git-scm.com/download/win
   - Click "Download for Windows"
   - Run the installer

2. **Installation Settings:**

   - ✅ Use default settings (just click "Next")
   - ✅ Select "Git from command line and also from 3rd-party software"
   - ✅ Use recommended text editor (VS Code if available)
   - ✅ Let Git decide the default branch name (will be "main")

3. **After Installation:**
   - **Restart VS Code** (important!)
   - Or reopen your terminal

---

## Step 2: Configure Git (First time only)

Open a new terminal in VS Code and run:

```powershell
# Set your name
git config --global user.name "Your Name"

# Set your email (use your GitHub email)
git config --global user.email "hafiz.awais.ds@gmail.com"

# Verify configuration
git config --list
```

---

## Step 3: Initialize Git Repository

```powershell
# Navigate to your project
cd C:\Users\Awais\.gemini\antigravity\scratch\ai-ml-blog

# Initialize git repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit: AI/ML Blog website with 10 posts"
```

---

## Step 4: Create GitHub Repository

### Option A: GitHub Website

1. Go to: https://github.com
2. Sign in with your account
3. Click the **"+"** icon (top-right) → **"New repository"**
4. Repository name: `ai-ml-blog` (or your choice)
5. Description: "Professional AI/ML blog with 10 comprehensive posts"
6. Keep it **Public** (or Private if you prefer)
7. **DON'T** initialize with README (we already have files)
8. Click **"Create repository"**

### Option B: GitHub Desktop (Easier!)

1. Download: https://desktop.github.com
2. Install and sign in
3. Click "Add" → "Add Existing Repository"
4. Browse to: `C:\Users\Awais\.gemini\antigravity\scratch\ai-ml-blog`
5. Click "Publish repository"
6. Choose name and visibility
7. **Done!** Your code is on GitHub

---

## Step 5: Push to GitHub (If using command line)

After creating the repository on GitHub, you'll see commands like this:

```powershell
# Connect to GitHub repository
git remote add origin https://github.com/YOUR_USERNAME/ai-ml-blog.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username!**

---

## Step 6: Deploy to Vercel (Recommended for Next.js)

### Why Vercel?

- ✅ Built by Next.js creators
- ✅ Best performance for Next.js
- ✅ Auto-deploy on git push
- ✅ Free for personal projects

### Steps:

1. **Go to:** https://vercel.com
2. **Sign up/Login** with GitHub
3. **Click:** "Add New" → "Project"
4. **Import** your `ai-ml-blog` repository
5. **Configure** (auto-detected):
   - Framework Preset: **Next.js**
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`
6. **Click "Deploy"**
7. **Wait 2-3 minutes**
8. **Get your live URL:** `https://your-blog.vercel.app`

---

## Alternative: Deploy to Netlify

1. **Go to:** https://app.netlify.com
2. **Sign in** with GitHub
3. **Click:** "Add new site" → "Import an existing project"
4. **Choose:** GitHub
5. **Select:** your `ai-ml-blog` repository
6. **Configure:**
   - Build command: `npm run build`
   - Publish directory: `.next`
7. **Click "Deploy"**

---

## Step 7: Future Updates

After initial deployment, updating is easy:

```powershell
# Make changes to your files
# ...editing files...

# Stage changes
git add .

# Commit changes
git commit -m "Updated blog post X"

# Push to GitHub
git push

# Vercel/Netlify will auto-deploy! 🎉
```

---

## 🎯 Quick Commands Reference

```powershell
# Check status
git status

# See commit history
git log --oneline

# Create new branch
git checkout -b feature-name

# Switch branches
git checkout main

# Pull latest changes
git pull

# Push changes
git push
```

---

## ✅ Verification Checklist

After deployment:

- [ ] Git installed and configured
- [ ] Repository initialized locally
- [ ] Code pushed to GitHub
- [ ] Deployed to Vercel/Netlify
- [ ] Live URL working
- [ ] All pages accessible
- [ ] Dark mode working
- [ ] Blog posts rendering correctly

---

## 🆘 Common Issues

**Problem:** `git: command not found`  
**Solution:** Restart terminal/VS Code after installing Git

**Problem:** Permission denied (publickey)  
**Solution:** Use HTTPS URL instead of SSH, or set up SSH keys

**Problem:** Build fails on Vercel  
**Solution:** Check build logs, ensure all dependencies in package.json

**Problem:** Images not showing  
**Solution:** Add images to `public/images/` and push to git

---

## 🎉 You're Done!

Once deployed:

1. ✅ Your code is version controlled (Git)
2. ✅ Backed up on GitHub
3. ✅ Live on the internet (Vercel/Netlify)
4. ✅ Auto-deploys on every push

**Your workflow now:**

1. Edit files locally
2. `git add .` → `git commit -m "message"` → `git push`
3. Automatically deploys in 2 minutes!

---

## 📞 Need Help?

- **Git Basics:** https://git-scm.com/doc
- **GitHub Guides:** https://guides.github.com
- **Vercel Docs:** https://vercel.com/docs
- **Netlify Docs:** https://docs.netlify.com

**Let's get your blog live!** 🚀

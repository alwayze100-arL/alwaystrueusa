# Deploying AlwaysTrueUSA to Render (Free)

## One-time setup (~10 minutes)

### 1. Create accounts (both free)
- GitHub: https://github.com/signup
- Render: https://render.com

### 2. Push code to GitHub
After creating your GitHub account, create a **new public repository** named `alwaystrueusa`.
Then connect this Replit project to it (Replit has a built-in GitHub sync button in the sidebar).

### 3. Deploy on Render
1. Go to https://dashboard.render.com
2. Click **"New +"** → **"Blueprint"**
3. Connect your GitHub account and select the `alwaystrueusa` repository
4. Render will auto-detect `render.yaml` and create:
   - A free Web Service (your app)
   - A free PostgreSQL database
5. Click **"Apply"**

### 4. Environment variables
After deploy, go to your Web Service → Environment and add:
- `STRIPE_SECRET_KEY` — your Stripe secret key (when ready)

### 5. Your live URL
Render gives you: `https://alwaystrueusa.onrender.com`
(or similar — you can customize it)

---

## Migrating back to Replit Core (when you upgrade)
1. Upgrade your Replit plan to Core
2. Click the **Deploy** button in Replit
3. Your app moves to `alwaystrueusa.replit.app` — same code, one click
4. Update any links you've shared

---

## Notes
- Free Render web services **spin down after 15 min of inactivity** (first visit after idle takes ~30 sec to wake up)
- Free PostgreSQL database is valid for **90 days**, then needs upgrade or migration
- Replit Core deployment has no spin-down and is always fast

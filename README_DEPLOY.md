# Deployment Guide // Tactical Archive

To move the **ANALYTICAL_UNIT_01** portfolio from local development to a public recruiter-facing URL, follow these steps:

## 1. Database (MongoDB Atlas)
1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/cloud/atlas).
2. Create a database user and whitelist `0.0.0.0/0` (or Vercel IPs).
3. Copy your Connection String. It should look like:
   `mongodb+srv://<user>:<password>@cluster.mongodb.net/portfolio?retryWrites=true&w=majority`

## 2. Environment Variables
In your hosting provider (Vercel/Netlify), set the following:
*   `DATABASE_URL`: Your Atlas connection string.
*   `NUXT_SESSION_PASSWORD`: A random 32-character string.

## 3. Build & Deploy
1. Connect your GitHub repository to Vercel.
2. The `vercel.json` and `nuxt.config.ts` are already configured for SSR.
3. Vercel will automatically run `npm run build` and deploy.

## 4. Final Verification
*   Visit `https://your-domain.com/api/stats` to verify the data pipe.
*   Visit `https://your-domain.com/admin` to log in and manage records.

---
**STATUS: READY FOR TRANSMISSION**

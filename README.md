# AURELIA — Jewelry E-Commerce Backend (Node.js + Express + MongoDB Atlas on Vercel)

## Run Locally

```bash
cd aurelia-jewelry-backend-vercel
npm install
cp .env.example .env
# Add your MongoDB Atlas URI to MONGODB_URI and set JWT_SECRET in .env

npm run seed     # Seed initial jewelry catalog into MongoDB Atlas
npm run dev      # Start local Express server on http://localhost:5000
```

## Deploy Backend to Vercel

1. Push this folder (`aurelia-jewelry-backend-vercel`) to a GitHub repository.
2. Create a new project on Vercel and import that repository.
3. In Vercel **Settings -> Environment Variables**, add:
   - `MONGODB_URI` = your MongoDB Atlas connection string (`mongodb+srv://...`)
   - `JWT_SECRET` = a long random secret string
   - `CLIENT_URL` = your Vercel frontend URL (e.g. `https://aurelia-jewelry.vercel.app`)
4. Deploy. Your API endpoints will live at:
   - `https://<your-backend>.vercel.app/api/health`
   - `https://<your-backend>.vercel.app/api/products`
   - `https://<your-backend>.vercel.app/api/auth/register`
   - `https://<your-backend>.vercel.app/api/auth/login`
   - `https://<your-backend>.vercel.app/api/orders`
5. In your **frontend** Vercel project, set `VITE_API_URL` to `https://<your-backend>.vercel.app` and redeploy.

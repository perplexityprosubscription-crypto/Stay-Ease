# StayEase — MERN Hotel Booking Demo

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/perplexityprosubscription-crypto/Stay-Ease)

A full-stack hotel discovery and booking demo built with MongoDB, Express, React, and Node.js.

## Features
- Browse and search hotels by city
- Hotel detail pages and room booking
- JWT-based registration and login
- View and cancel your bookings
- Admin endpoints for creating and managing hotels
- Demo-friendly seed data

## Local development
1. Install Node.js 18+ and MongoDB.
2. In `server`, copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
3. In `client`, copy `.env.example` to `.env`. Keep `VITE_API_URL=http://localhost:5000`.
4. Run `npm install` in both `server` and `client`.
5. Start the API: `cd server && npm run dev`.
6. Start the UI: `cd client && npm run dev`.
7. Open http://localhost:5173.

## Deploy to Render
This repository includes a root-level `render.yaml` Blueprint for the frontend and API.

1. Push this repository to GitHub (branch `main`).
2. Sign in to Render and choose **New → Blueprint**.
3. Connect `perplexityprosubscription-crypto/Stay-Ease` and deploy the Blueprint from `render.yaml`.
4. When prompted, provide `MONGO_URI` from your MongoDB Atlas cluster. Render generates `JWT_SECRET` automatically. The frontend's API URL is linked automatically by the Blueprint. The API permits Render-hosted frontend origins; set `CLIENT_URL` on the API only if you later use a custom domain.
5. Create the initial demo listings once: open the API service's Shell and run `npm run seed` from its service directory. The seed script replaces the current hotel collection, so do not run it again after adding real listings.

Render builds the React app from `client` and runs the Express API from `server`. The API health endpoint is `/api/health`.

## Important production notes
This is a demonstration MVP, not yet a production-ready booking platform. It does not include payment processing, email verification, password reset, rate limiting, booking inventory locking, or a full admin dashboard. Admin role assignment currently requires a controlled database update. Review security, privacy, booking validation, and operational requirements before accepting real customers or payments.

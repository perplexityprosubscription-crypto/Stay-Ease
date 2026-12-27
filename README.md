# StayEase — MERN Hotel Booking Demo

A full-stack hotel discovery and booking demo built with MongoDB, Express, React, and Node.js.

## Features
- Browse and search hotels by city
- Hotel detail pages and room booking
- JWT-based registration and login
- View and cancel your bookings
- Admin endpoints for creating and managing hotels
- Demo-friendly seed data

## Quick start
1. Install Node.js 18+ and MongoDB.
2. In `server`, copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
3. Run `npm install` in both `server` and `client`.
4. Start the API: `cd server && npm run dev`.
5. Start the UI: `cd client && npm run dev`.
6. Open http://localhost:5173.

The API runs on port 5000 by default. This is a demonstration MVP: configure real email, payment processing, rate limits, and transactional inventory controls before production use.

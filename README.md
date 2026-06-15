# PopX Authentication Application

Production-ready full-stack PopX authentication assignment built as a monorepo with a Vite React frontend and an Express + MongoDB backend. The UI recreates the provided mobile-auth mockups inside a centered device frame while the backend delivers JWT-based authentication, protected profile access, and deployment-ready configuration.

## Features

- Pixel-focused PopX mobile UI rendered in a centered 375px device canvas
- React Router routes for landing, login, register, and account pages
- Context API auth state with token persistence and profile rehydration
- Axios service layer with credentialed cookie auth and normalized API errors
- Express API with registration, login, and protected profile endpoints
- MongoDB persistence through Mongoose
- JWT authentication with 7-day expiry
- bcrypt password hashing
- Encrypted user PII at rest using AES-256-GCM
- HttpOnly auth cookies, stricter CORS, security headers, and auth rate limiting
- Deployment-ready environment configuration for Vercel, Render, and MongoDB Atlas

## Tech Stack

### Frontend

- React 19
- Vite
- React Router DOM
- Axios
- CSS Modules
- React Icons

### Backend

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- bcryptjs
- dotenv
- cors

## Project Structure

```text
PopX/
├── client/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.js
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── package.json
```

## Installation

```bash
npm install
```

## Environment Variables

### Frontend: `client/.env`

```bash
VITE_API_URL=http://localhost:5000/api
```

### Backend: `server/.env`

```bash
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_jwt_key
ENCRYPTION_KEY=64_character_hex_key_for_aes_256_gcm
CLIENT_URL=http://localhost:5173
ALLOWED_ORIGINS=http://localhost:5173,https://your-frontend-domain.vercel.app
COOKIE_NAME=popx_auth
```

## Local Development

Start both frontend and backend from the repository root:

```bash
npm run dev
```

Default local URLs:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## API Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/profile`

## Deployment Instructions

### Frontend on Vercel

1. Import the repository into Vercel.
2. Set the project root directory to the repository root (`.`).
3. Set the build command to `npm install && npm run build` and the output directory to `client/dist`.
4. Add `VITE_API_URL` pointing to the deployed backend URL ending in `/api`.
5. Deploy. The included `vercel.json` configures Vercel to build the client package and serve the SPA correctly.

### Backend on Render

1. Create a new Web Service from the same repository.
2. Set the root directory to `server`.
3. Build command: `npm install`
4. Start command: `npm start`
5. Add `PORT`, `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL` environment variables.
6. Add `ENCRYPTION_KEY`, `ALLOWED_ORIGINS`, and optionally `COOKIE_NAME`.

### Database on MongoDB Atlas

1. Create a MongoDB Atlas cluster.
2. Add a database user and whitelist your deployment IPs.
3. Copy the connection string into `MONGO_URI`.

## Suggested Commit Sequence

- `feat: create authentication flow`
- `feat: add account settings page`
- `feat: integrate JWT authentication`
- `style: pixel perfect UI improvements`

## Submission Notes

- The account screen uses a fixed design-copy description block to match the supplied mockup.
- The profile avatar is a bundled asset styled to resemble the design with a camera badge overlay.
- The root workspace is configured so `npm install` and `npm run dev` work from the repository root.
- User profile fields are encrypted before being stored in MongoDB, so raw database readers cannot read the original values without the server-side encryption key.

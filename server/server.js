import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { connectDB } from './config/db.js';
import { getAllowedOrigins } from './config/security.js';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
const allowedOrigins = getAllowedOrigins();

app.set('trust proxy', 1);
app.disable('x-powered-by');

app.use((req, res, next) => {
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-site');
  next();
});

app.use(
  cors({
    origin(origin, callback) {
      if (process.env.DEV_MOCK === 'true') {
        // Allow all origins for local development with mock server
        return callback(null, true);
      }

      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error('Origin not allowed by CORS'));
    },
    credentials: true,
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);
app.use(express.json({ limit: '10kb' }));

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Developer-only mock endpoints (enabled when DEV_MOCK=true)
if (process.env.DEV_MOCK === 'true') {
  const devUser = {
    id: 'dev-user-1',
    fullName: 'Developer Demo',
    email: 'dev@local.test',
    phoneNumber: '+1234567890',
    companyName: 'PopX Dev',
    isAgency: false
  };

  let currentDevUser = { ...devUser };

  const updateDevUser = (payload) => {
    currentDevUser = {
      ...currentDevUser,
      id: 'dev-user-1',
      fullName: payload.fullName || currentDevUser.fullName,
      email: payload.email?.toLowerCase() || currentDevUser.email,
      phoneNumber: payload.phoneNumber || currentDevUser.phoneNumber,
      companyName: payload.companyName || currentDevUser.companyName,
      isAgency: payload.isAgency === true || payload.isAgency === 'true',
      profileImage:
        payload.gender === 'male' ? 'himmel' : payload.gender === 'female' ? 'fireren' : currentDevUser.profileImage
    };
    return currentDevUser;
  };

  app.get('/api/auth/profile', (req, res) => {
    return res.json({ user: currentDevUser });
  });

  app.post('/api/auth/login', (req, res) => {
    return res.json({ user: currentDevUser });
  });

  app.post('/api/auth/register', (req, res) => {
    const payload = req.body;
    const registeredUser = updateDevUser(payload);

    return res.status(201).json({ user: registeredUser });
  });

  app.post('/api/auth/logout', (req, res) => {
    currentDevUser = { ...devUser };
    return res.json({ ok: true });
  });

  // Clear stored dev user entirely (useful when you want to re-register)
  app.post('/api/auth/clear', (req, res) => {
    currentDevUser = null;
    return res.json({ ok: true });
  });
} else {
  app.use('/api/auth', authRoutes);
}

app.use((error, req, res, next) => {
  if (error.message === 'Origin not allowed by CORS') {
    return res.status(403).json({ message: 'Request origin is not allowed.' });
  }

  return next(error);
});

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found.' });
});

async function startServer() {
  try {
    if (!process.env.JWT_SECRET) {
      process.env.JWT_SECRET = 'dev_jwt_secret';
      console.warn('Warning: JWT_SECRET is not defined. Using fallback development secret.');
    }

    if (!process.env.ENCRYPTION_KEY) {
      process.env.ENCRYPTION_KEY = '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef';
      console.warn('Warning: ENCRYPTION_KEY is not defined. Using fallback development key.');
    }
    if (process.env.DEV_MOCK === 'true') {
      console.warn('DEV_MOCK=true — skipping database connection for local development.');
    } else {
      await connectDB();
    }
    app.listen(port, () => {
      console.log(`Server listening on port ${port}`);
    });
  } catch (error) {
    console.error('Server startup failed:', error.message);
    process.exit(1);
  }
}

startServer();

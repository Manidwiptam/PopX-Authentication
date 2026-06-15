import { Router } from 'express';
import { getProfile, login, logout, register } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import { rateLimit } from '../middleware/rateLimitMiddleware.js';

const router = Router();
const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  maxRequests: 20,
  message: 'Too many authentication attempts. Please try again later.'
});

router.post('/register', authRateLimit, register);
router.post('/login', authRateLimit, login);
router.post('/logout', protect, logout);
router.get('/profile', protect, getProfile);

export default router;

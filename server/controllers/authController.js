import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import {
  encryptField,
  getCookieName,
  getCookieOptions,
  getJwtExpiry,
  hashLookupValue
} from '../config/security.js';
import User from '../models/User.js';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9\s-]{10,15}$/;

function generateToken(userId) {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: getJwtExpiry() });
}

function normalizeUserPayload(body) {
  return {
    fullName: body.fullName?.trim(),
    phoneNumber: body.phoneNumber?.trim(),
    email: body.email?.trim().toLowerCase(),
    password: body.password,
    companyName: body.companyName?.trim(),
    isAgency: Boolean(body.isAgency)
  };
}

function setAuthCookie(res, token) {
  res.cookie(getCookieName(), token, getCookieOptions());
}

function clearAuthCookie(res) {
  res.clearCookie(getCookieName(), {
    ...getCookieOptions(),
    maxAge: undefined
  });
}

export async function register(req, res) {
  try {
    const payload = normalizeUserPayload(req.body);

    if (
      !payload.fullName ||
      !payload.phoneNumber ||
      !payload.email ||
      !payload.password ||
      !payload.companyName
    ) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    if (!emailPattern.test(payload.email)) {
      return res.status(400).json({ message: 'Please provide a valid email address.' });
    }

    if (!phonePattern.test(payload.phoneNumber)) {
      return res.status(400).json({ message: 'Please provide a valid phone number.' });
    }

    if (payload.password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    }

    const existingUser = await User.findOne({ emailHash: hashLookupValue(payload.email) });

    if (existingUser) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    const hashedPassword = await bcrypt.hash(payload.password, 10);
    const user = await User.create({
      fullNameEncrypted: encryptField(payload.fullName),
      phoneNumberEncrypted: encryptField(payload.phoneNumber),
      emailEncrypted: encryptField(payload.email),
      emailHash: hashLookupValue(payload.email),
      password: hashedPassword,
      companyNameEncrypted: encryptField(payload.companyName),
      isAgency: payload.isAgency
    });
    const token = generateToken(user._id.toString());
    setAuthCookie(res, token);

    return res.status(201).json({
      user: user.toSafeObject()
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Unable to register user.' });
  }
}

export async function login(req, res) {
  try {
    const email = req.body.email?.trim().toLowerCase();
    const password = req.body.password;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    if (!emailPattern.test(email)) {
      return res.status(400).json({ message: 'Please provide a valid email address.' });
    }

    const user = await User.findOne({ emailHash: hashLookupValue(email) });

    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const passwordMatches = await bcrypt.compare(password, user.password);

    if (!passwordMatches) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = generateToken(user._id.toString());
    setAuthCookie(res, token);

    return res.status(200).json({
      user: user.toSafeObject()
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Unable to login user.' });
  }
}

export async function getProfile(req, res) {
  return res.status(200).json({
    user: req.user.toSafeObject()
  });
}

export async function logout(req, res) {
  clearAuthCookie(res);
  return res.status(200).json({ message: 'Logged out successfully.' });
}

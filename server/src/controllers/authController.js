import jwt from 'jsonwebtoken';
import { Admin } from '../models/Admin.js';
import { env } from '../config/env.js';
import { AUTH_COOKIE_NAME } from '../middleware/auth.js';
import { changePasswordSchema, loginSchema } from '../utils/validators.js';

const signToken = (admin) =>
  jwt.sign({ sub: admin._id.toString(), role: admin.role }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });

const cookieOptions = () => ({
  httpOnly: true,
  secure: env.isProd,
  sameSite: env.isProd ? 'none' : 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: '/',
});

export const loginAdmin = async (req, res, next) => {
  try {
    const parsed = loginSchema.parse(req.body);
    const admin = await Admin.findOne({ email: parsed.email.toLowerCase() }).select('+password');

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const isMatch = await admin.comparePassword(parsed.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    admin.lastLoginAt = new Date();
    await admin.save();

    const token = signToken(admin);
    res.cookie(AUTH_COOKIE_NAME, token, cookieOptions());

    res.json({
      success: true,
      message: 'Signed in successfully.',
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        lastLoginAt: admin.lastLoginAt,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const logoutAdmin = (_req, res) => {
  res.clearCookie(AUTH_COOKIE_NAME, {
    httpOnly: true,
    secure: env.isProd,
    sameSite: env.isProd ? 'none' : 'lax',
    path: '/',
  });
  res.json({ success: true, message: 'Signed out successfully.' });
};

export const getCurrentAdmin = async (req, res) => {
  res.json({
    success: true,
    admin: {
      id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
      role: req.admin.role,
      lastLoginAt: req.admin.lastLoginAt,
    },
  });
};

export const changePassword = async (req, res, next) => {
  try {
    const parsed = changePasswordSchema.parse(req.body);
    const admin = await Admin.findById(req.admin._id).select('+password');
    const isMatch = await admin.comparePassword(parsed.currentPassword);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Current password is incorrect.',
      });
    }

    admin.password = parsed.newPassword;
    await admin.save();

    res.json({ success: true, message: 'Password updated successfully.' });
  } catch (err) {
    next(err);
  }
};

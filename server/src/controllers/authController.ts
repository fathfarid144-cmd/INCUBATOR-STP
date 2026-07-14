import { Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import prisma from '../config/db';
import { AuthRequest } from '../middleware/authMiddleware';
import logger from '../utils/logger';

// ─── Validation Schemas ──────────────────────

const registerSchema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter'),
  email: z.string().email('Format email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
  phone: z.string().optional(),
});

const loginSchema = z.object({
  email: z.string().email('Format email tidak valid'),
  password: z.string().min(1, 'Password tidak boleh kosong'),
});

const updateProfileSchema = z.object({
  name: z.string().min(2).optional(),
  phone: z.string().optional(),
  gender: z.string().optional(),
  birthDate: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  province: z.string().optional(),
  businessName: z.string().optional(),
  foundedYear: z.string().optional(),
  sector: z.string().optional(),
  stage: z.string().optional(),
  teamSize: z.string().optional(),
  website: z.string().optional(),
  instagram: z.string().optional(),
  linkedin: z.string().optional(),
  businessDesc: z.string().optional(),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Password lama tidak boleh kosong'),
  newPassword: z.string().min(6, 'Password baru minimal 6 karakter'),
});

// ─── Helper ──────────────────────────────────

function generateToken(payload: { id: string; email: string; role: string }): string {
  const secret = process.env.JWT_SECRET!;
  // Default: 7 days in seconds
  const expiresIn = parseInt(process.env.JWT_EXPIRES_IN || '604800', 10);
  return jwt.sign(payload, secret, { expiresIn });
}

// ─── Controllers ─────────────────────────────

/**
 * POST /api/auth/register
 */
export const register = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: 'Validasi gagal.',
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const { name, email, password, phone } = parsed.data;

    // Check duplicate email
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      res.status(409).json({ success: false, message: 'Email sudah terdaftar.' });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: 'USER',
        profile: {
          create: {
            phone: phone || null,
          },
        },
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    const token = generateToken({ id: user.id, email: user.email, role: user.role });

    logger.info(`New user registered: ${user.email}`);

    res.status(201).json({
      success: true,
      message: 'Registrasi berhasil.',
      data: { user, token },
    });
  } catch (error) {
    logger.error('Register error:', error);
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server.' });
  }
};

/**
 * POST /api/auth/login
 */
export const login = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: 'Validasi gagal.',
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const { email, password } = parsed.data;

    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, name: true, email: true, password: true, role: true, isActive: true },
    });

    if (!user || !user.isActive) {
      res.status(401).json({ success: false, message: 'Email atau password salah.' });
      return;
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      res.status(401).json({ success: false, message: 'Email atau password salah.' });
      return;
    }

    const token = generateToken({ id: user.id, email: user.email, role: user.role });

    logger.info(`User logged in: ${user.email}`);

    res.json({
      success: true,
      message: 'Login berhasil.',
      data: {
        user: { id: user.id, name: user.name, email: user.email, role: user.role },
        token,
      },
    });
  } catch (error) {
    logger.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server.' });
  }
};

/**
 * GET /api/auth/me
 */
export const getMe = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.id },
      select: {
        id: true, name: true, email: true, role: true, createdAt: true,
        profile: true,
      },
    });

    if (!user) {
      res.status(404).json({ success: false, message: 'User tidak ditemukan.' });
      return;
    }

    res.json({ success: true, data: user });
  } catch (error) {
    logger.error('GetMe error:', error);
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server.' });
  }
};

/**
 * PUT /api/auth/profile
 */
export const updateProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const parsed = updateProfileSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: 'Validasi gagal.',
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const { name, ...profileData } = parsed.data;

    // Update user name if provided
    if (name) {
      await prisma.user.update({
        where: { id: req.user!.id },
        data: { name },
      });
    }

    // Upsert profile
    const profile = await prisma.profile.upsert({
      where: { userId: req.user!.id },
      update: {
        ...profileData,
        birthDate: profileData.birthDate ? new Date(profileData.birthDate) : undefined,
      },
      create: {
        userId: req.user!.id,
        ...profileData,
        birthDate: profileData.birthDate ? new Date(profileData.birthDate) : undefined,
      },
    });

    res.json({
      success: true,
      message: 'Profil berhasil diperbarui.',
      data: profile,
    });
  } catch (error) {
    logger.error('UpdateProfile error:', error);
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server.' });
  }
};

/**
 * PUT /api/auth/change-password
 */
export const changePassword = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const parsed = changePasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: 'Validasi gagal.',
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const { currentPassword, newPassword } = parsed.data;

    const user = await prisma.user.findUnique({
      where: { id: req.user!.id },
      select: { password: true },
    });

    if (!user) {
      res.status(404).json({ success: false, message: 'User tidak ditemukan.' });
      return;
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      res.status(400).json({ success: false, message: 'Password lama salah.' });
      return;
    }

    const hashedPassword = await bcrypt.hash(newPassword, 12);
    await prisma.user.update({
      where: { id: req.user!.id },
      data: { password: hashedPassword },
    });

    logger.info(`Password changed for user: ${req.user!.email}`);

    res.json({ success: true, message: 'Password berhasil diubah.' });
  } catch (error) {
    logger.error('ChangePassword error:', error);
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server.' });
  }
};

import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { prisma } from '../config/prisma.js';
import { signAuthToken } from '../middleware/auth.js';
import { asyncHandler, ApiError } from '../utils/errors.js';

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  phone: z.string().optional(),
  organization: z.string().optional()
});

const loginSchema = z.object({ email: z.string().email(), password: z.string().min(1) });

export const register = asyncHandler(async (req, res) => {
  const payload = registerSchema.parse(req.body);
  const exists = await prisma.user.findUnique({ where: { email: payload.email } });
  if (exists) throw new ApiError(409, 'এই ইমেইল দিয়ে ইতোমধ্যে অ্যাকাউন্ট আছে।');

  const user = await prisma.user.create({
    data: {
      name: payload.name,
      email: payload.email,
      passwordHash: await bcrypt.hash(payload.password, 12),
      phone: payload.phone,
      organization: payload.organization,
      subscriptions: { create: { plan: 'FREE', status: 'ACTIVE' } }
    },
    select: { id: true, name: true, email: true, role: true }
  });

  res.status(201).json({ user, token: signAuthToken(user) });
});

export const login = asyncHandler(async (req, res) => {
  const payload = loginSchema.parse(req.body);
  const user = await prisma.user.findUnique({ where: { email: payload.email } });
  if (!user || !(await bcrypt.compare(payload.password, user.passwordHash))) {
    throw new ApiError(401, 'ইমেইল বা পাসওয়ার্ড সঠিক নয়।');
  }

  const authUser = { id: user.id, email: user.email, role: user.role };
  res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role }, token: signAuthToken(authUser) });
});

export const me = asyncHandler(async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user!.id },
    select: { id: true, name: true, email: true, role: true, phone: true, organization: true, subscriptions: true }
  });
  res.json({ user });
});

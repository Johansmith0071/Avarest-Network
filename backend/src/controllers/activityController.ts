import { prisma } from '../config/prisma.js';
import { asyncHandler } from '../utils/errors.js';

export const listActivity = asyncHandler(async (req, res) => {
  const activity = await prisma.activityLog.findMany({
    where: { userId: req.user!.id },
    orderBy: { createdAt: 'desc' },
    take: 50
  });
  res.json({ activity });
});

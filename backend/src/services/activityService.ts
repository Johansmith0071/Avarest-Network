import { prisma } from '../config/prisma.js';

export async function logActivity(userId: string, action: string, metadata?: Record<string, unknown>, documentId?: string) {
  await prisma.activityLog.create({
    data: { userId, action, metadata, documentId }
  });
}

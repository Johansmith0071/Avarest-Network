import { z } from 'zod';
import { prisma } from '../config/prisma.js';
import { asyncHandler } from '../utils/errors.js';

const mockLandRecords = [
  { dagNumber: '১২৩', khotianNumber: '৪৫৬', mouza: 'সাভার', ownerName: 'নমুনা মালিক', landSize: '১০ শতাংশ', landType: 'নাল' },
  { dagNumber: '৭৮৯', khotianNumber: '১০১', mouza: 'কেরানীগঞ্জ', ownerName: 'ডেমো রেকর্ড', landSize: '৫ শতাংশ', landType: 'ভিটা' }
];

const searchSchema = z.object({
  dagNumber: z.string().optional(),
  khotianNumber: z.string().optional()
}).refine((value) => value.dagNumber || value.khotianNumber, 'দাগ বা খতিয়ান নম্বর প্রয়োজন।');

export const searchLandRecords = asyncHandler(async (req, res) => {
  const query = searchSchema.parse(req.query);
  const records = await prisma.landRecord.findMany({
    where: {
      AND: [
        query.dagNumber ? { dagNumber: query.dagNumber } : {},
        query.khotianNumber ? { khotianNumber: query.khotianNumber } : {}
      ]
    },
    take: 20
  });

  const fallback = mockLandRecords.filter((record) =>
    (!query.dagNumber || record.dagNumber === query.dagNumber) &&
    (!query.khotianNumber || record.khotianNumber === query.khotianNumber)
  );

  res.json({ records: records.length ? records : fallback, source: records.length ? 'DATABASE' : 'MOCK_DATABASE' });
});

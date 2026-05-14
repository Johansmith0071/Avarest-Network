import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.landRecord.upsert({
    where: { dagNumber_khotianNumber_mouza: { dagNumber: '১২৩', khotianNumber: '৪৫৬', mouza: 'সাভার' } },
    update: {},
    create: { dagNumber: '১২৩', khotianNumber: '৪৫৬', mouza: 'সাভার', ownerName: 'নমুনা মালিক', landSize: '১০ শতাংশ', landType: 'নাল' }
  });
  await prisma.landRecord.upsert({
    where: { dagNumber_khotianNumber_mouza: { dagNumber: '৭৮৯', khotianNumber: '১০১', mouza: 'কেরানীগঞ্জ' } },
    update: {},
    create: { dagNumber: '৭৮৯', khotianNumber: '১০১', mouza: 'কেরানীগঞ্জ', ownerName: 'ডেমো রেকর্ড', landSize: '৫ শতাংশ', landType: 'ভিটা' }
  });
}

main().finally(async () => prisma.$disconnect());

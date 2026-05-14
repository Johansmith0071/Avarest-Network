import { z } from 'zod';
import { prisma } from '../config/prisma.js';
import { generateDolil } from '../services/aiDolilService.js';
import { logActivity } from '../services/activityService.js';
import { renderStampPaperPdf } from '../services/pdfService.js';
import { ApiError, asyncHandler } from '../utils/errors.js';

const dolilSchema = z.object({
  buyerName: z.string().optional(),
  sellerName: z.string().optional(),
  fatherOrHusbandName: z.string().optional(),
  nid: z.string().optional(),
  address: z.string().optional(),
  dagNumber: z.string().optional(),
  khotianNumber: z.string().optional(),
  mouza: z.string().optional(),
  landType: z.string().optional(),
  landArea: z.string().optional(),
  totalPrice: z.string().optional(),
  date: z.string().optional()
});

export const createDocument = asyncHandler(async (req, res) => {
  const input = dolilSchema.parse(req.body);
  const generatedText = await generateDolil(input);
  const title = `${input.mouza || 'নতুন'} ${input.dagNumber || ''} বিক্রয় দলিল`.trim();
  const document = await prisma.document.create({
    data: { userId: req.user!.id, title, inputPayload: input, generatedText }
  });
  await logActivity(req.user!.id, 'DOCUMENT_CREATED', { title }, document.id);
  res.status(201).json({ document });
});

export const listDocuments = asyncHandler(async (req, res) => {
  const documents = await prisma.document.findMany({ where: { userId: req.user!.id }, orderBy: { createdAt: 'desc' } });
  res.json({ documents });
});

export const getDocument = asyncHandler(async (req, res) => {
  const document = await prisma.document.findFirst({ where: { id: req.params.id, userId: req.user!.id } });
  if (!document) throw new ApiError(404, 'ডকুমেন্ট পাওয়া যায়নি।');
  res.json({ document });
});

export const deleteDocument = asyncHandler(async (req, res) => {
  const document = await prisma.document.findFirst({ where: { id: req.params.id, userId: req.user!.id } });
  if (!document) throw new ApiError(404, 'ডকুমেন্ট পাওয়া যায়নি।');
  await prisma.document.delete({ where: { id: document.id } });
  await logActivity(req.user!.id, 'DOCUMENT_DELETED', { title: document.title });
  res.status(204).send();
});

export const downloadPdf = asyncHandler(async (req, res) => {
  const document = await prisma.document.findFirst({ where: { id: req.params.id, userId: req.user!.id } });
  if (!document) throw new ApiError(404, 'ডকুমেন্ট পাওয়া যায়নি।');
  const pdf = await renderStampPaperPdf(document.title, document.generatedText);
  await logActivity(req.user!.id, 'PDF_DOWNLOADED', { title: document.title }, document.id);
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${document.id}.pdf"`);
  res.send(pdf);
});

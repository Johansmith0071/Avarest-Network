import { Router } from 'express';
import { createDocument, deleteDocument, downloadPdf, getDocument, listDocuments } from '../controllers/documentController.js';
import { requireAuth } from '../middleware/auth.js';

export const documentRoutes = Router();
documentRoutes.use(requireAuth);
documentRoutes.get('/', listDocuments);
documentRoutes.post('/', createDocument);
documentRoutes.get('/:id', getDocument);
documentRoutes.delete('/:id', deleteDocument);
documentRoutes.get('/:id/pdf', downloadPdf);

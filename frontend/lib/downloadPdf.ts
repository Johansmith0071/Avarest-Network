import { API_URL, getToken } from './api';

export async function downloadPdf(documentId: string) {
  const response = await fetch(`${API_URL}/documents/${documentId}/pdf`, {
    headers: getToken() ? { Authorization: `Bearer ${getToken()}` } : undefined
  });
  if (!response.ok) throw new Error('PDF ডাউনলোড করা যায়নি।');
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${documentId}.pdf`;
  link.click();
  URL.revokeObjectURL(url);
}

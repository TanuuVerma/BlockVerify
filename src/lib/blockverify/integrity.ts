import { z } from 'zod';
export const MAX_FILE_SIZE = 10 * 1024 * 1024;
export const FILE_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
export function validateFile(file: Pick<File, 'size' | 'type'>) {
  if (!FILE_TYPES.includes(file.type)) throw new Error('Choose a PDF, JPG, JPEG, or PNG document.');
  if (file.size === 0 || file.size > MAX_FILE_SIZE) throw new Error('The document must be between 1 byte and 10 MB.');
}
export async function hashFile(file: File) {
  validateFile(file);
  const bytes = await file.arrayBuffer();
  const signature = new Uint8Array(bytes).slice(0, 8);
  const valid = file.type === 'application/pdf' ? new TextDecoder().decode(signature).startsWith('%PDF-') : file.type === 'image/png' ? signature[0] === 137 && signature[1] === 80 && signature[2] === 78 && signature[3] === 71 : signature[0] === 255 && signature[1] === 216 && signature[2] === 255;
  if (!valid) throw new Error('The document content does not match its file type.');
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, '0')).join('');
}
export function integrityResult(record: { hash: string; status: string } | null, hash?: string) {
  if (!record) return 'UNREGISTERED';
  if (record.status === 'revoked') return 'REVOKED';
  if (hash && hash !== record.hash) return 'ALTERED';
  return 'VERIFIED';
}
export const verificationSchema = z.object({
  result: z.enum(['VERIFIED', 'ALTERED', 'REVOKED', 'UNREGISTERED']), hash_match: z.boolean().nullable(), verified_at: z.string(), method: z.string(),
  document: z.object({ id:z.string(), name:z.string(), recipient:z.string(), issuer:z.string(), document_type:z.string(), issue_date:z.string(), hash:z.string(), status:z.string(), blockchain_status:z.string(), transaction_hash:z.string().nullable(), created_at:z.string() }).nullable(),
  revocation: z.object({reason:z.string(), created_at:z.string()}).nullable(),
});
export type Verification = z.infer<typeof verificationSchema>;
export function dateLabel(value: string) { return new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year:'numeric' }); }
export function timeLabel(value: string) { return new Date(value).toLocaleString('en-US', {month:'short', day:'numeric', hour:'2-digit', minute:'2-digit'}); }
export function downloadText(text: string, filename: string, type='text/plain') {
  const url=URL.createObjectURL(new Blob([text],{type})); const a=document.createElement('a'); a.href=url; a.download=filename; a.click(); URL.revokeObjectURL(url);
}

import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import type { Request } from 'express';
import multer from 'multer';
import { AppError } from '../middleware/errorHandler';

// Private directory for certificates and marksheets — NOT served via express.static.
// Files are only streamed through authorized API routes that verify admin auth or isApproved=true.
export const privateDocsDir = path.resolve(process.cwd(), 'uploads', 'documents');

if (!fs.existsSync(privateDocsDir)) {
  fs.mkdirSync(privateDocsDir, { recursive: true });
}

const ALLOWED_EXTENSIONS = new Set(['.pdf', '.png', '.jpg', '.jpeg', '.webp']);
const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/webp',
]);

export function sanitizeExtension(originalName: string, mimeType: string): string {
  const ext = path.extname(originalName).toLowerCase();
  if (ALLOWED_EXTENSIONS.has(ext)) {
    return ext;
  }
  switch (mimeType) {
    case 'application/pdf':
      return '.pdf';
    case 'image/png':
      return '.png';
    case 'image/jpeg':
      return '.jpg';
    case 'image/webp':
      return '.webp';
    default:
      return '';
  }
}

export function generateStorageKey(originalName: string, mimeType: string): string {
  const safeExt = sanitizeExtension(originalName, mimeType);
  const rand = crypto.randomBytes(16).toString('hex');
  return `doc-${Date.now()}-${rand}${safeExt}`;
}

const privateStorage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, privateDocsDir);
  },
  filename: (_req, file, cb) => {
    cb(null, generateStorageKey(file.originalname, file.mimetype));
  },
});

export const documentUpload = multer({
  storage: privateStorage,
  limits: {
    fileSize: 8 * 1024 * 1024, // 8 MB max per document
  },
  fileFilter: (_req: Request, file, cb) => {
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      cb(new AppError('Only PDF, PNG, JPEG, and WebP files are allowed.', 400));
      return;
    }
    const ext = path.extname(file.originalname).toLowerCase();
    if (ext && !ALLOWED_EXTENSIONS.has(ext)) {
      cb(new AppError('Invalid file extension. Allowed: .pdf, .png, .jpg, .jpeg, .webp', 400));
      return;
    }
    cb(null, true);
  },
});

export function resolvePrivateDocPath(storageKey: string): string | null {
  // Prevent directory traversal attacks
  const base = path.basename(storageKey);
  if (base !== storageKey || base.includes('..') || base.includes('/') || base.includes('\\')) {
    return null;
  }
  const fullPath = path.resolve(privateDocsDir, base);
  if (!fullPath.startsWith(privateDocsDir)) {
    return null;
  }
  return fullPath;
}

export function deletePrivateFile(storageKey: string): void {
  const filePath = resolvePrivateDocPath(storageKey);
  if (!filePath) return;
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  } catch {
    // Log silently; DB record cleanup should still proceed
    console.warn(`Could not delete stored document file: ${storageKey}`);
  }
}

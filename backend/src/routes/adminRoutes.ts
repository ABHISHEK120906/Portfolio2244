import { Router } from 'express';
import path from 'path';
import os from 'os';
import fs from 'fs';
import multer from 'multer';
import { prisma } from '../lib/prisma';
import { requireAuth } from '../middleware/authMiddleware';
import { validateBody } from '../middleware/validate';
import {
  academicRecordSchema,
  certificationSchema,
  documentMetadataSchema,
  educationSchema,
  experienceSchema,
  profileUpdateSchema,
  projectSchema,
  skillSchema,
} from '../validators/schemas';
import {
  deletePrivateFile,
  documentUpload,
  resolvePrivateDocPath,
} from '../services/storageService';
import { AppError } from '../middleware/errorHandler';

const router = Router();
router.use(requireAuth);

// Safe local uploads directory (also supports external URLs in DB for stateless deployments)
// On serverless environments (e.g. Vercel), process.cwd() is read-only, so lazily fall back to /tmp.
const uploadsDir = path.resolve(process.cwd(), 'uploads');
const tempUploadsDir = path.resolve(os.tmpdir(), 'uploads');

function ensureWritableUploadsDir(): string {
  const candidates = process.env.VERCEL ? [tempUploadsDir] : [uploadsDir, tempUploadsDir];
  for (const dir of candidates) {
    try {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      return dir;
    } catch {
      // Read-only filesystem — try next writable candidate
    }
  }
  return tempUploadsDir;
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, ensureWritableUploadsDir()),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const safeExt = ['.pdf', '.png', '.jpg', '.jpeg', '.webp'].includes(ext) ? ext : '';
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${file.fieldname}-${unique}${safeExt}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ['application/pdf', 'image/png', 'image/jpeg', 'image/webp'];
    if (!allowed.includes(file.mimetype)) {
      cb(new AppError('Only PDF, PNG, JPEG, and WebP files are allowed.', 400));
      return;
    }
    cb(null, true);
  },
});

// Overview dashboard stats
router.get('/overview', async (_req, res, next) => {
  try {
    const [
      projects,
      skills,
      experiences,
      education,
      certifications,
      documents,
      academicRecords,
      totalMessages,
      unreadMessages,
    ] = await Promise.all([
      prisma.project.count(),
      prisma.skill.count(),
      prisma.experience.count(),
      prisma.education.count(),
      prisma.certification.count(),
      prisma.document.count(),
      prisma.academicRecord.count(),
      prisma.contactMessage.count(),
      prisma.contactMessage.count({ where: { isRead: false } }),
    ]);

    res.json({
      projects,
      skills,
      experiences,
      education,
      certifications,
      documents,
      academicRecords,
      totalMessages,
      unreadMessages,
    });
  } catch (err) {
    next(err);
  }
});

// File upload helper (resume PDF, avatar, project screenshot)
router.post('/upload', upload.single('file'), (req, res, next) => {
  try {
    if (!req.file) {
      throw new AppError('No file provided.', 400);
    }
    res.status(201).json({
      url: `/uploads/${req.file.filename}`,
      filename: req.file.filename,
      mimetype: req.file.mimetype,
      size: req.file.size,
    });
  } catch (err) {
    next(err);
  }
});

// PROFILE
router.get('/profile', async (_req, res, next) => {
  try {
    const profile = await prisma.profile.findUnique({ where: { id: 'primary' } });
    res.json(profile);
  } catch (err) {
    next(err);
  }
});

router.put('/profile', validateBody(profileUpdateSchema), async (req, res, next) => {
  try {
    const updated = await prisma.profile.upsert({
      where: { id: 'primary' },
      update: req.body,
      create: { id: 'primary', ...req.body },
    });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

// SKILLS CRUD
router.get('/skills', async (_req, res, next) => {
  try {
    const skills = await prisma.skill.findMany({
      orderBy: [{ world: 'asc' }, { sortOrder: 'asc' }, { name: 'asc' }],
    });
    res.json(skills);
  } catch (err) {
    next(err);
  }
});

router.post('/skills', validateBody(skillSchema), async (req, res, next) => {
  try {
    const created = await prisma.skill.create({ data: req.body });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

router.put('/skills/:id', validateBody(skillSchema), async (req, res, next) => {
  try {
    const updated = await prisma.skill.update({
      where: { id: String(req.params.id) },
      data: req.body,
    });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete('/skills/:id', async (req, res, next) => {
  try {
    await prisma.skill.delete({ where: { id: String(req.params.id) } });
    res.json({ deleted: true });
  } catch (err) {
    next(err);
  }
});

// PROJECTS CRUD
router.get('/projects', async (_req, res, next) => {
  try {
    const projects = await prisma.project.findMany({
      orderBy: [{ featured: 'desc' }, { sortOrder: 'asc' }, { createdAt: 'desc' }],
      include: { skills: { select: { id: true, name: true, world: true } } },
    });
    res.json(projects);
  } catch (err) {
    next(err);
  }
});

router.post('/projects', validateBody(projectSchema), async (req, res, next) => {
  try {
    const { skillIds, ...projectData } = req.body;
    const created = await prisma.project.create({
      data: {
        ...projectData,
        skills: skillIds?.length ? { connect: skillIds.map((id: string) => ({ id })) } : undefined,
      },
      include: { skills: { select: { id: true, name: true, world: true } } },
    });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

router.put('/projects/:id', validateBody(projectSchema), async (req, res, next) => {
  try {
    const { skillIds, ...projectData } = req.body;
    const updated = await prisma.project.update({
      where: { id: String(req.params.id) },
      data: {
        ...projectData,
        skills: skillIds
          ? { set: skillIds.map((id: string) => ({ id })) }
          : undefined,
      },
      include: { skills: { select: { id: true, name: true, world: true } } },
    });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete('/projects/:id', async (req, res, next) => {
  try {
    await prisma.project.delete({ where: { id: String(req.params.id) } });
    res.json({ deleted: true });
  } catch (err) {
    next(err);
  }
});

// EXPERIENCE CRUD
router.get('/experiences', async (_req, res, next) => {
  try {
    const items = await prisma.experience.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });
    res.json(items);
  } catch (err) {
    next(err);
  }
});

router.post('/experiences', validateBody(experienceSchema), async (req, res, next) => {
  try {
    const created = await prisma.experience.create({ data: req.body });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

router.put('/experiences/:id', validateBody(experienceSchema), async (req, res, next) => {
  try {
    const updated = await prisma.experience.update({
      where: { id: String(req.params.id) },
      data: req.body,
    });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete('/experiences/:id', async (req, res, next) => {
  try {
    await prisma.experience.delete({ where: { id: String(req.params.id) } });
    res.json({ deleted: true });
  } catch (err) {
    next(err);
  }
});

// EDUCATION CRUD
router.get('/education', async (_req, res, next) => {
  try {
    const items = await prisma.education.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });
    res.json(items);
  } catch (err) {
    next(err);
  }
});

router.post('/education', validateBody(educationSchema), async (req, res, next) => {
  try {
    const created = await prisma.education.create({ data: req.body });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

router.put('/education/:id', validateBody(educationSchema), async (req, res, next) => {
  try {
    const updated = await prisma.education.update({
      where: { id: String(req.params.id) },
      data: req.body,
    });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete('/education/:id', async (req, res, next) => {
  try {
    await prisma.education.delete({ where: { id: String(req.params.id) } });
    res.json({ deleted: true });
  } catch (err) {
    next(err);
  }
});

// CERTIFICATIONS CRUD
router.get('/certifications', async (_req, res, next) => {
  try {
    const items = await prisma.certification.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
      include: {
        document: {
          select: {
            id: true,
            title: true,
            originalName: true,
            mimeType: true,
            isApproved: true,
          },
        },
      },
    });
    res.json(
      items.map((item) => ({
        ...item,
        document: item.document
          ? {
              ...item.document,
              previewUrl: `/api/admin/documents/${item.document.id}/file`,
            }
          : null,
      }))
    );
  } catch (err) {
    next(err);
  }
});

router.post('/certifications', validateBody(certificationSchema), async (req, res, next) => {
  try {
    const created = await prisma.certification.create({ data: req.body });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

router.put('/certifications/:id', validateBody(certificationSchema), async (req, res, next) => {
  try {
    const updated = await prisma.certification.update({
      where: { id: String(req.params.id) },
      data: req.body,
    });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete('/certifications/:id', async (req, res, next) => {
  try {
    await prisma.certification.delete({ where: { id: String(req.params.id) } });
    res.json({ deleted: true });
  } catch (err) {
    next(err);
  }
});

// CONTACT MESSAGES
router.get('/messages', async (_req, res, next) => {
  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: [{ isRead: 'asc' }, { createdAt: 'desc' }],
    });
    res.json(messages);
  } catch (err) {
    next(err);
  }
});

router.patch('/messages/:id/read', async (req, res, next) => {
  try {
    const isRead = Boolean(req.body?.isRead ?? true);
    const updated = await prisma.contactMessage.update({
      where: { id: String(req.params.id) },
      data: { isRead },
    });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete('/messages/:id', async (req, res, next) => {
  try {
    await prisma.contactMessage.delete({ where: { id: String(req.params.id) } });
    res.json({ deleted: true });
  } catch (err) {
    next(err);
  }
});

// DOCUMENTS MANAGEMENT (Private Storage + Neon PostgreSQL Metadata)
router.get('/documents', async (_req, res, next) => {
  try {
    const docs = await prisma.document.findMany({
      orderBy: [{ docType: 'asc' }, { sortOrder: 'asc' }, { createdAt: 'desc' }],
      include: {
        _count: {
          select: {
            certifications: true,
            academicRecords: true,
          },
        },
      },
    });
    res.json(
      docs.map((doc) => ({
        id: doc.id,
        title: doc.title,
        description: doc.description,
        docType: doc.docType,
        category: doc.category,
        originalName: doc.originalName,
        storageProvider: doc.storageProvider,
        externalUrl: doc.externalUrl,
        mimeType: doc.mimeType,
        sizeBytes: doc.sizeBytes,
        isApproved: doc.isApproved,
        sortOrder: doc.sortOrder,
        previewUrl: `/api/admin/documents/${doc.id}/file`,
        publicPreviewUrl: doc.isApproved ? `/api/documents/${doc.id}/file` : null,
        linkedCount: doc._count.certifications + doc._count.academicRecords,
        createdAt: doc.createdAt,
        updatedAt: doc.updatedAt,
      }))
    );
  } catch (err) {
    next(err);
  }
});

// Upload a new document (multipart/form-data with 'file' field)
router.post('/documents', documentUpload.single('file'), async (req, res, next) => {
  try {
    const parsed = documentMetadataSchema.safeParse({
      title: req.body.title,
      description: req.body.description,
      docType: req.body.docType || 'CERTIFICATE',
      category: req.body.category || 'Other',
      externalUrl: req.body.externalUrl,
      isApproved: req.body.isApproved === 'true' || req.body.isApproved === true,
      sortOrder: req.body.sortOrder ?? 0,
    });

    if (!parsed.success) {
      if (req.file) {
        deletePrivateFile(req.file.filename);
      }
      res.status(400).json({
        error: 'Validation failed.',
        details: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    if (!req.file && !parsed.data.externalUrl) {
      throw new AppError('Please attach a PDF/image file or provide an external cloud URL.', 400);
    }

    const created = await prisma.document.create({
      data: {
        title: parsed.data.title,
        description: parsed.data.description ?? null,
        docType: parsed.data.docType,
        category: parsed.data.category,
        originalName: req.file ? req.file.originalname : `${parsed.data.title}.url`,
        storageKey: req.file ? req.file.filename : `cloud-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
        storageProvider: req.file ? 'local' : 'cloud',
        externalUrl: parsed.data.externalUrl ?? null,
        mimeType: req.file ? req.file.mimetype : 'application/pdf',
        sizeBytes: req.file ? req.file.size : 0,
        isApproved: parsed.data.isApproved,
        sortOrder: parsed.data.sortOrder,
      },
    });

    res.status(201).json({
      ...created,
      previewUrl: `/api/admin/documents/${created.id}/file`,
      publicPreviewUrl: created.isApproved ? `/api/documents/${created.id}/file` : null,
    });
  } catch (err) {
    if (req.file) {
      deletePrivateFile(req.file.filename);
    }
    next(err);
  }
});

// Update document metadata / approval / category
router.put('/documents/:id', validateBody(documentMetadataSchema), async (req, res, next) => {
  try {
    const updated = await prisma.document.update({
      where: { id: String(req.params.id) },
      data: {
        title: req.body.title,
        description: req.body.description ?? null,
        docType: req.body.docType,
        category: req.body.category,
        externalUrl: req.body.externalUrl ?? null,
        isApproved: req.body.isApproved,
        sortOrder: req.body.sortOrder,
      },
    });
    res.json({
      ...updated,
      previewUrl: `/api/admin/documents/${updated.id}/file`,
      publicPreviewUrl: updated.isApproved ? `/api/documents/${updated.id}/file` : null,
    });
  } catch (err) {
    next(err);
  }
});

// Replace stored file for an existing document
router.put('/documents/:id/replace', documentUpload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) {
      throw new AppError('No replacement file provided.', 400);
    }

    const existing = await prisma.document.findUnique({
      where: { id: String(req.params.id) },
    });

    if (!existing) {
      deletePrivateFile(req.file.filename);
      throw new AppError('Document not found.', 404);
    }

    const updated = await prisma.document.update({
      where: { id: existing.id },
      data: {
        originalName: req.file.originalname,
        storageKey: req.file.filename,
        storageProvider: 'local',
        externalUrl: null,
        mimeType: req.file.mimetype,
        sizeBytes: req.file.size,
      },
    });

    if (existing.storageProvider === 'local') {
      deletePrivateFile(existing.storageKey);
    }

    res.json({
      ...updated,
      previewUrl: `/api/admin/documents/${updated.id}/file`,
      publicPreviewUrl: updated.isApproved ? `/api/documents/${updated.id}/file` : null,
    });
  } catch (err) {
    if (req.file) {
      deletePrivateFile(req.file.filename);
    }
    next(err);
  }
});

// Authenticated admin preview of ANY document (including unapproved)
router.get('/documents/:id/file', async (req, res, next) => {
  try {
    const doc = await prisma.document.findUnique({
      where: { id: String(req.params.id) },
    });

    if (!doc) {
      throw new AppError('Document not found.', 404);
    }

    if (doc.externalUrl) {
      res.redirect(doc.externalUrl);
      return;
    }

    const filePath = resolvePrivateDocPath(doc.storageKey);
    if (!filePath || !fs.existsSync(filePath)) {
      throw new AppError('Stored file not found on server.', 404);
    }

    res.setHeader('Content-Type', doc.mimeType);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Disposition', `inline; filename="${doc.originalName.replace(/[^a-zA-Z0-9._-]/g, '_')}"`);
    res.setHeader('Cache-Control', 'private, no-store');
    fs.createReadStream(filePath).pipe(res);
  } catch (err) {
    next(err);
  }
});

// Delete document and its stored file
router.delete('/documents/:id', async (req, res, next) => {
  try {
    const existing = await prisma.document.findUnique({
      where: { id: String(req.params.id) },
    });

    if (!existing) {
      throw new AppError('Document not found.', 404);
    }

    await prisma.document.delete({ where: { id: existing.id } });
    if (existing.storageProvider === 'local') {
      deletePrivateFile(existing.storageKey);
    }

    res.json({ deleted: true });
  } catch (err) {
    next(err);
  }
});

// ACADEMIC RECORDS CRUD (Admin-only view includes private identifiers)
router.get('/academic-records', async (_req, res, next) => {
  try {
    const records = await prisma.academicRecord.findMany({
      orderBy: [{ semesterNumber: 'asc' }, { sortOrder: 'asc' }],
      include: {
        subjects: {
          orderBy: [{ sortOrder: 'asc' }, { subjectName: 'asc' }],
        },
        marksheetDoc: {
          select: {
            id: true,
            title: true,
            originalName: true,
            mimeType: true,
            isApproved: true,
          },
        },
      },
    });
    res.json(
      records.map((r) => ({
        ...r,
        marksheetDoc: r.marksheetDoc
          ? {
              ...r.marksheetDoc,
              previewUrl: `/api/admin/documents/${r.marksheetDoc.id}/file`,
            }
          : null,
      }))
    );
  } catch (err) {
    next(err);
  }
});

router.post('/academic-records', validateBody(academicRecordSchema), async (req, res, next) => {
  try {
    const { subjects, ...recordData } = req.body;
    const created = await prisma.academicRecord.create({
      data: {
        ...recordData,
        subjects: subjects?.length
          ? {
              create: subjects.map((s: Record<string, unknown>, idx: number) => ({
                subjectName: String(s.subjectName),
                subjectCode: (s.subjectCode as string | null) ?? null,
                marksObtained: (s.marksObtained as string | null) ?? null,
                maxMarks: (s.maxMarks as string | null) ?? null,
                grade: (s.grade as string | null) ?? null,
                credits: (s.credits as string | null) ?? null,
                sortOrder: typeof s.sortOrder === 'number' ? s.sortOrder : idx,
              })),
            }
          : undefined,
      },
      include: { subjects: { orderBy: [{ sortOrder: 'asc' }] } },
    });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

router.put('/academic-records/:id', validateBody(academicRecordSchema), async (req, res, next) => {
  try {
    const recordId = String(req.params.id);
    const { subjects, ...recordData } = req.body;

    const updated = await prisma.$transaction(async (tx) => {
      if (subjects) {
        await tx.subjectMark.deleteMany({ where: { academicRecordId: recordId } });
      }
      return tx.academicRecord.update({
        where: { id: recordId },
        data: {
          ...recordData,
          subjects: subjects?.length
            ? {
                create: subjects.map((s: Record<string, unknown>, idx: number) => ({
                  subjectName: String(s.subjectName),
                  subjectCode: (s.subjectCode as string | null) ?? null,
                  marksObtained: (s.marksObtained as string | null) ?? null,
                  maxMarks: (s.maxMarks as string | null) ?? null,
                  grade: (s.grade as string | null) ?? null,
                  credits: (s.credits as string | null) ?? null,
                  sortOrder: typeof s.sortOrder === 'number' ? s.sortOrder : idx,
                })),
              }
            : undefined,
        },
        include: { subjects: { orderBy: [{ sortOrder: 'asc' }] } },
      });
    });

    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete('/academic-records/:id', async (req, res, next) => {
  try {
    await prisma.academicRecord.delete({ where: { id: String(req.params.id) } });
    res.json({ deleted: true });
  } catch (err) {
    next(err);
  }
});

export default router;


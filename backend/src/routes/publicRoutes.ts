import { Router } from 'express';
import fs from 'fs';
import rateLimit from 'express-rate-limit';
import { prisma } from '../lib/prisma';
import { env } from '../config/env';
import { validateBody } from '../middleware/validate';
import { contactMessageSchema } from '../validators/schemas';
import { fetchGitHubSummary } from '../services/githubService';
import { resolvePrivateDocPath } from '../services/storageService';
import { AppError } from '../middleware/errorHandler';

const router = Router();

const contactRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many messages sent from this IP. Please try again later.' },
});

router.get('/health', async (_req, res, next) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: 'ok', database: 'connected', timestamp: new Date().toISOString() });
  } catch (err) {
    next(err);
  }
});

router.get('/portfolio', async (_req, res, next) => {
  try {
    const [profile, skills, projects, experiences, education, certificationsRaw, academicRecordsRaw] =
      await Promise.all([
        prisma.profile.findUnique({ where: { id: 'primary' } }),
        prisma.skill.findMany({ orderBy: [{ world: 'asc' }, { sortOrder: 'asc' }, { name: 'asc' }] }),
        prisma.project.findMany({
          orderBy: [{ featured: 'desc' }, { sortOrder: 'asc' }, { createdAt: 'desc' }],
          include: { skills: { select: { id: true, name: true, world: true } } },
        }),
        prisma.experience.findMany({ orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }] }),
        prisma.education.findMany({ orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }] }),
        // Privacy guard: only publicly approved certifications
        prisma.certification.findMany({
          where: { isApproved: true },
          orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
          include: {
            document: {
              select: {
                id: true,
                title: true,
                mimeType: true,
                originalName: true,
                isApproved: true,
                externalUrl: true,
              },
            },
          },
        }),
        // Privacy guard: only approved academic records, explicitly excluding rollNumber, registrationNo, dateOfBirth, privateNotes
        prisma.academicRecord.findMany({
          where: { isApproved: true },
          orderBy: [{ semesterNumber: 'asc' }, { sortOrder: 'asc' }],
          select: {
            id: true,
            semesterLabel: true,
            semesterNumber: true,
            academicYear: true,
            sgpa: true,
            totalMarks: true,
            resultStatus: true,
            showMarksPublic: true,
            sortOrder: true,
            subjects: {
              orderBy: [{ sortOrder: 'asc' }, { subjectName: 'asc' }],
              select: {
                id: true,
                subjectName: true,
                subjectCode: true,
                marksObtained: true,
                maxMarks: true,
                grade: true,
                credits: true,
                sortOrder: true,
              },
            },
            marksheetDoc: {
              select: {
                id: true,
                title: true,
                mimeType: true,
                originalName: true,
                isApproved: true,
                externalUrl: true,
              },
            },
          },
        }),
      ]);

    // Strip unapproved document previews so private files are never exposed
    const certifications = certificationsRaw.map(({ document, ...cert }) => ({
      ...cert,
      document:
        document && document.isApproved
          ? {
              id: document.id,
              title: document.title,
              mimeType: document.mimeType,
              originalName: document.originalName,
              previewUrl: `/api/documents/${document.id}/file`,
            }
          : null,
    }));

    // Strip subject marks unless showMarksPublic is enabled; strip unapproved marksheet docs
    const academicRecords = academicRecordsRaw.map(({ marksheetDoc, subjects, ...rec }) => ({
      ...rec,
      subjects: rec.showMarksPublic ? subjects : [],
      marksheet:
        marksheetDoc && marksheetDoc.isApproved
          ? {
              id: marksheetDoc.id,
              title: marksheetDoc.title,
              mimeType: marksheetDoc.mimeType,
              originalName: marksheetDoc.originalName,
              previewUrl: `/api/documents/${marksheetDoc.id}/file`,
            }
          : null,
    }));

    // Compute factual, DB-derived analytics summary (zero fabricated proficiency percentages)
    const fullStackSkills = skills.filter((s) => s.world === 'FULL_STACK');
    const dataAnalyticsSkills = skills.filter((s) => s.world === 'DATA_ANALYTICS');

    const skillCategoryCountsMap = new Map<string, number>();
    for (const s of dataAnalyticsSkills) {
      skillCategoryCountsMap.set(s.category, (skillCategoryCountsMap.get(s.category) ?? 0) + 1);
    }

    const fsCategoryCountsMap = new Map<string, number>();
    for (const s of fullStackSkills) {
      fsCategoryCountsMap.set(s.category, (fsCategoryCountsMap.get(s.category) ?? 0) + 1);
    }

    const projectWorldMap = new Map<string, number>([
      ['FULL_STACK', 0],
      ['DATA_ANALYTICS', 0],
      ['HYBRID', 0],
    ]);
    for (const p of projects) {
      projectWorldMap.set(p.world, (projectWorldMap.get(p.world) ?? 0) + 1);
    }

    res.json({
      profile,
      skills,
      projects,
      experiences,
      education,
      certifications,
      academicRecords,
      analytics: {
        counts: {
          fullStackSkills: fullStackSkills.length,
          dataAnalyticsSkills: dataAnalyticsSkills.length,
          projects: projects.length,
          certifications: certifications.length,
          academicRecords: academicRecords.length,
          simulations: experiences.filter((e) => e.type === 'VIRTUAL_SIMULATION').length,
          workExperiences: experiences.filter(
            (e) => e.type === 'WORK_EXPERIENCE' || e.type === 'INTERNSHIP'
          ).length,
        },
        dataAnalyticsByCategory: Array.from(skillCategoryCountsMap.entries()).map(([category, count]) => ({
          category,
          count,
        })),
        fullStackByCategory: Array.from(fsCategoryCountsMap.entries()).map(([category, count]) => ({
          category,
          count,
        })),
        projectsByWorld: Array.from(projectWorldMap.entries()).map(([world, count]) => ({
          world,
          count,
        })),
      },
    });
  } catch (err) {
    next(err);
  }
});

// Public preview endpoint — STRICTLY checks isApproved === true before serving any document
router.get('/documents/:id/file', async (req, res, next) => {
  try {
    const doc = await prisma.document.findUnique({
      where: { id: String(req.params.id) },
    });

    if (!doc || !doc.isApproved) {
      throw new AppError('Document not found or not approved for public viewing.', 404);
    }

    if (doc.externalUrl) {
      res.redirect(doc.externalUrl);
      return;
    }

    const filePath = resolvePrivateDocPath(doc.storageKey);
    if (!filePath || !fs.existsSync(filePath)) {
      throw new AppError('Stored document file is unavailable.', 404);
    }

    res.setHeader('Content-Type', doc.mimeType);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Disposition', `inline; filename="${doc.originalName.replace(/[^a-zA-Z0-9._-]/g, '_')}"`);
    res.setHeader('Cache-Control', 'public, max-age=300');
    fs.createReadStream(filePath).pipe(res);
  } catch (err) {
    next(err);
  }
});

router.get('/github', async (_req, res, next) => {
  try {
    const profile = await prisma.profile.findUnique({
      where: { id: 'primary' },
      select: { githubUsername: true, githubUrl: true },
    });

    let username = profile?.githubUsername?.trim() || env.GITHUB_USERNAME?.trim() || null;

    if (!username && profile?.githubUrl) {
      const match = profile.githubUrl.match(/github\.com\/([^/?#]+)/i);
      if (match?.[1]) {
        username = match[1];
      }
    }

    const summary = await fetchGitHubSummary(username);
    res.json(summary);
  } catch (err) {
    next(err);
  }
});

router.post('/contact', contactRateLimiter, validateBody(contactMessageSchema), async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;
    const saved = await prisma.contactMessage.create({
      data: {
        name,
        email,
        subject: subject ?? null,
        message,
      },
      select: {
        id: true,
        createdAt: true,
      },
    });
    res.status(201).json({
      message: 'Thank you for reaching out. Your message has been received.',
      id: saved.id,
      createdAt: saved.createdAt,
    });
  } catch (err) {
    next(err);
  }
});

export default router;


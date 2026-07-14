import { Response } from 'express';
import { z } from 'zod';
import prisma from '../config/db';
import { AuthRequest } from '../middleware/authMiddleware';
import logger from '../utils/logger';

// ─── Validation Schemas ──────────────────────

const createTemplateSchema = z.object({
  programId: z.string().uuid(),
  title: z.string().min(1, 'Judul form wajib diisi'),
  description: z.string().optional(),
});

const createFieldSchema = z.object({
  name: z.string().min(1),
  label: z.string().min(1),
  type: z.enum([
    'TEXT', 'TEXTAREA', 'NUMBER', 'EMAIL', 'SELECT',
    'MULTISELECT', 'CHECKBOX', 'RADIO', 'DATE', 'FILE', 'URL',
  ]),
  placeholder: z.string().optional(),
  options: z.string().optional(), // JSON string
  isRequired: z.boolean().optional(),
  order: z.number().int().optional(),
});

const submitResponseSchema = z.object({
  formTemplateId: z.string().uuid(),
  answers: z.record(z.unknown()), // { fieldName: value }
});

// ─── Template Controllers (Admin only) ───────

/**
 * POST /api/forms/templates
 * Create a new form template for a program.
 */
export const createTemplate = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const parsed = createTemplateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: 'Validasi gagal.',
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const { programId, title, description } = parsed.data;

    // Verify program exists
    const program = await prisma.program.findUnique({ where: { id: programId } });
    if (!program) {
      res.status(404).json({ success: false, message: 'Program tidak ditemukan.' });
      return;
    }

    // Check if template already exists for this program
    const existing = await prisma.formTemplate.findUnique({ where: { programId } });
    if (existing) {
      res.status(409).json({ success: false, message: 'Form template untuk program ini sudah ada.' });
      return;
    }

    const template = await prisma.formTemplate.create({
      data: { programId, title, description },
      include: { fields: true },
    });

    logger.info(`Form template created: ${template.id} for program ${programId}`);

    res.status(201).json({ success: true, data: template });
  } catch (error) {
    logger.error('CreateTemplate error:', error);
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server.' });
  }
};

/**
 * GET /api/forms/templates/:id
 * Get a form template with all its fields.
 */
export const getTemplate = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const template = await prisma.formTemplate.findUnique({
      where: { id: req.params.id as string },
      include: {
        fields: { orderBy: { order: 'asc' } },
        program: { select: { id: true, title: true, status: true } },
      },
    });

    if (!template) {
      res.status(404).json({ success: false, message: 'Form template tidak ditemukan.' });
      return;
    }

    res.json({ success: true, data: template });
  } catch (error) {
    logger.error('GetTemplate error:', error);
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server.' });
  }
};

/**
 * GET /api/forms/templates
 * List all form templates.
 */
export const listTemplates = async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    const templates = await prisma.formTemplate.findMany({
      include: {
        program: { select: { id: true, title: true } },
        _count: { select: { fields: true, responses: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ success: true, data: templates });
  } catch (error) {
    logger.error('ListTemplates error:', error);
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server.' });
  }
};

/**
 * DELETE /api/forms/templates/:id
 */
export const deleteTemplate = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const templateId = req.params.id as string;
    await prisma.formTemplate.delete({ where: { id: templateId } });
    logger.info(`Form template deleted: ${templateId}`);
    res.json({ success: true, message: 'Form template berhasil dihapus.' });
  } catch (error) {
    logger.error('DeleteTemplate error:', error);
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server.' });
  }
};

// ─── Field Controllers (Admin only) ──────────

/**
 * POST /api/forms/templates/:templateId/fields
 * Add a field to a form template.
 */
export const addField = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const parsed = createFieldSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: 'Validasi gagal.',
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const templateId = req.params.templateId as string;

    const template = await prisma.formTemplate.findUnique({ where: { id: templateId } });
    if (!template) {
      res.status(404).json({ success: false, message: 'Form template tidak ditemukan.' });
      return;
    }

    const field = await prisma.formField.create({
      data: {
        formTemplateId: templateId as string,
        ...parsed.data,
      },
    });

    logger.info(`Field added to template ${templateId}: ${field.name}`);

    res.status(201).json({ success: true, data: field });
  } catch (error) {
    logger.error('AddField error:', error);
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server.' });
  }
};

/**
 * PUT /api/forms/fields/:fieldId
 * Update a form field.
 */
export const updateField = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const parsed = createFieldSchema.partial().safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: 'Validasi gagal.',
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const field = await prisma.formField.update({
      where: { id: req.params.fieldId as string },
      data: parsed.data,
    });

    res.json({ success: true, data: field });
  } catch (error) {
    logger.error('UpdateField error:', error);
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server.' });
  }
};

/**
 * DELETE /api/forms/fields/:fieldId
 */
export const deleteField = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    await prisma.formField.delete({ where: { id: req.params.fieldId as string } });
    res.json({ success: true, message: 'Field berhasil dihapus.' });
  } catch (error) {
    logger.error('DeleteField error:', error);
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server.' });
  }
};

// ─── Response Controllers (User submits) ─────

/**
 * POST /api/forms/responses
 * Submit a form response (user-facing).
 */
export const submitResponse = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const parsed = submitResponseSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: 'Validasi gagal.',
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const { formTemplateId, answers } = parsed.data;

    // Verify template exists
    const template = await prisma.formTemplate.findUnique({
      where: { id: formTemplateId },
      include: { fields: true },
    });

    if (!template) {
      res.status(404).json({ success: false, message: 'Form template tidak ditemukan.' });
      return;
    }

    // Validate required fields
    const missingFields: string[] = [];
    for (const field of template.fields) {
      if (field.isRequired && (answers[field.name] === undefined || answers[field.name] === '')) {
        missingFields.push(field.label);
      }
    }

    if (missingFields.length > 0) {
      res.status(400).json({
        success: false,
        message: `Field berikut wajib diisi: ${missingFields.join(', ')}`,
      });
      return;
    }

    const response = await prisma.formResponse.create({
      data: {
        formTemplateId,
        userId: req.user!.id,
        answers: JSON.stringify(answers),
      },
    });

    logger.info(`Form response submitted by ${req.user!.email} for template ${formTemplateId}`);

    res.status(201).json({ success: true, data: response });
  } catch (error) {
    logger.error('SubmitResponse error:', error);
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server.' });
  }
};

/**
 * GET /api/forms/responses?templateId=xxx
 * List responses for a template (Admin only).
 */
export const listResponses = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { templateId } = req.query;

    const where = templateId ? { formTemplateId: templateId as string } : {};

    const responses = await prisma.formResponse.findMany({
      where,
      include: {
        user: { select: { id: true, name: true, email: true } },
        formTemplate: { select: { id: true, title: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    // Parse answers JSON for convenience
    const data = responses.map((r) => ({
      ...r,
      answers: JSON.parse(r.answers),
    }));

    res.json({ success: true, data });
  } catch (error) {
    logger.error('ListResponses error:', error);
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server.' });
  }
};

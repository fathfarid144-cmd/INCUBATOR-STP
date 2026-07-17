const { PrismaClient } = require("@prisma/client");
const { body, validationResult } = require("express-validator");
const fs = require("fs");

const prisma = new PrismaClient();

const handleValidation = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });
  return null;
};

const deleteFile = (filePath) => {
  if (filePath && fs.existsSync(filePath)) fs.unlinkSync(filePath);
};

// ── Validators ─────────────────────────────────────────────────────────────

exports.validateProgram = [
  body("name").notEmpty().withMessage("Name is required").trim(),
  body("description").notEmpty().withMessage("Description is required"),
  body("category").notEmpty().withMessage("Category is required").trim(),
  body("duration").notEmpty().withMessage("Duration is required").trim(),
  body("benefit").notEmpty().withMessage("Benefit is required"),
  body("features").notEmpty().withMessage("Features is required"),
];

// ── Controllers ────────────────────────────────────────────────────────────

exports.getAll = async (req, res) => {
  try {
    const { category } = req.query;
    const where = category ? { category } : {};

    const [programs, total] = await Promise.all([
      prisma.program.findMany({ where, orderBy: { createdAt: "desc" } }),
      prisma.program.count({ where }),
    ]);

    res.json({ data: programs, total });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const program = await prisma.program.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!program) return res.status(404).json({ message: "Program not found" });
    res.json(program);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.create = async (req, res) => {
  if (handleValidation(req, res)) return;
  if (!req.files?.image?.[0])
    return res.status(422).json({ message: "Image is required" });

  try {
    const program = await prisma.program.create({
      data: {
        ...req.body,
        image: req.files.image[0].path.replace(/\\/g, "/"),
      },
    });
    res.status(201).json(program);
  } catch (err) {
    deleteFile(req.files?.image?.[0]?.path);
    res.status(500).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  if (handleValidation(req, res)) return;

  try {
    const existing = await prisma.program.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!existing) return res.status(404).json({ message: "Program not found" });

    const data = { ...req.body };

    if (req.files?.image?.[0]) {
      deleteFile(existing.image);
      data.image = req.files.image[0].path.replace(/\\/g, "/");
    }

    const program = await prisma.program.update({
      where: { id: Number(req.params.id) },
      data,
    });
    res.json(program);
  } catch (err) {
    deleteFile(req.files?.image?.[0]?.path);
    res.status(500).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const existing = await prisma.program.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!existing) return res.status(404).json({ message: "Program not found" });

    deleteFile(existing.image);
    await prisma.program.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: "Program deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

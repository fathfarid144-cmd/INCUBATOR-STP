const { PrismaClient } = require("@prisma/client");
const { body, validationResult } = require("express-validator");
const fs = require("fs");

const prisma = new PrismaClient();

const handleValidation = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(422).json({ errors: errors.array() });
  return null;
};

const deleteFile = (filePath) => {
  if (filePath && fs.existsSync(filePath)) fs.unlinkSync(filePath);
};

// ── Validators ─────────────────────────────────────────────────────────────

exports.validateCommunity = [
  body("title").notEmpty().withMessage("Title is required").trim(),
  body("description").notEmpty().withMessage("Description is required"),
  body("linkUrl").notEmpty().withMessage("Link URL is required").trim(),
];

// ── Controllers ────────────────────────────────────────────────────────────

exports.getAll = async (req, res) => {
  try {
    const [data, total] = await Promise.all([
      prisma.communityInfo.findMany({ orderBy: { createdAt: "desc" } }),
      prisma.communityInfo.count(),
    ]);
    res.json({ data, total });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const item = await prisma.communityInfo.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!item) return res.status(404).json({ message: "Community info not found" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.create = async (req, res) => {
  if (handleValidation(req, res)) return;
  if (!req.files?.image?.[0])
    return res.status(422).json({ message: "Image is required" });

  try {
    const item = await prisma.communityInfo.create({
      data: {
        ...req.body,
        image: req.files.image[0].path.replace(/\\/g, "/"),
      },
    });
    res.status(201).json(item);
  } catch (err) {
    deleteFile(req.files?.image?.[0]?.path);
    res.status(500).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  if (handleValidation(req, res)) return;

  try {
    const existing = await prisma.communityInfo.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!existing) return res.status(404).json({ message: "Community info not found" });

    const data = { ...req.body };

    if (req.files?.image?.[0]) {
      deleteFile(existing.image);
      data.image = req.files.image[0].path.replace(/\\/g, "/");
    }

    const item = await prisma.communityInfo.update({
      where: { id: Number(req.params.id) },
      data,
    });
    res.json(item);
  } catch (err) {
    deleteFile(req.files?.image?.[0]?.path);
    res.status(500).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const existing = await prisma.communityInfo.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!existing) return res.status(404).json({ message: "Community info not found" });

    deleteFile(existing.image);
    await prisma.communityInfo.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: "Community info deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

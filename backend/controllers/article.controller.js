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

exports.validateArticle = [
  body("title").notEmpty().withMessage("Title is required").trim(),
  body("category").notEmpty().withMessage("Category is required").trim(),
  body("content").notEmpty().withMessage("Content is required"),
  body("author").notEmpty().withMessage("Author is required").trim(),
  body("date").isISO8601().withMessage("Date must be a valid ISO date"),
];

// ── Controllers ────────────────────────────────────────────────────────────

exports.getAll = async (req, res) => {
  try {
    const { category } = req.query;
    const where = category ? { category } : {};

    const [articles, total] = await Promise.all([
      prisma.article.findMany({
        where,
        orderBy: { date: "desc" },
      }),
      prisma.article.count({ where }),
    ]);

    res.json({ data: articles, total });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const article = await prisma.article.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!article) return res.status(404).json({ message: "Article not found" });
    res.json(article);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.create = async (req, res) => {
  if (handleValidation(req, res)) return;
  if (!req.files?.image?.[0])
    return res.status(422).json({ message: "Image is required" });

  try {
    const article = await prisma.article.create({
      data: {
        ...req.body,
        date: new Date(req.body.date),
        image: req.files.image[0].path.replace(/\\/g, "/"),
      },
    });
    res.status(201).json(article);
  } catch (err) {
    deleteFile(req.files?.image?.[0]?.path);
    res.status(500).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  if (handleValidation(req, res)) return;

  try {
    const existing = await prisma.article.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!existing) return res.status(404).json({ message: "Article not found" });

    const data = { ...req.body, date: new Date(req.body.date) };

    if (req.files?.image?.[0]) {
      deleteFile(existing.image);
      data.image = req.files.image[0].path.replace(/\\/g, "/");
    }

    const article = await prisma.article.update({
      where: { id: Number(req.params.id) },
      data,
    });
    res.json(article);
  } catch (err) {
    deleteFile(req.files?.image?.[0]?.path);
    res.status(500).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const existing = await prisma.article.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!existing) return res.status(404).json({ message: "Article not found" });

    deleteFile(existing.image);
    await prisma.article.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: "Article deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
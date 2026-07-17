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

exports.validateEvent = [
  body("name").notEmpty().withMessage("Name is required").trim(),
  body("category").notEmpty().withMessage("Category is required").trim(),
  body("date").isISO8601().withMessage("Date must be a valid ISO date"),
  body("location").notEmpty().withMessage("Location is required"),
  body("participant").notEmpty().withMessage("Location is required"),
  body("description").notEmpty().withMessage("Description is required"),
  body("article").notEmpty().withMessage("Article content is required"),
];

exports.getAll = async (req, res) => {
  try {
    const { category } = req.query;
    const where = category ? { category } : {};

    const [events, total] = await Promise.all([
      prisma.event.findMany({ where, orderBy: { date: "desc" } }),
      prisma.event.count({ where }),
    ]);

    res.json({ data: events, total });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const event = await prisma.event.findUnique({ where: { id: Number(req.params.id) } });
    if (!event) return res.status(404).json({ message: "Event not found" });
    res.json(event);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.create = async (req, res) => {
  if (handleValidation(req, res)) return;
  if (!req.files?.image?.[0])
    return res.status(422).json({ message: "Image is required" });

  try {
    const event = await prisma.event.create({
      data: { ...req.body, date: new Date(req.body.date), image: req.files.image[0].path.replace(/\\/g, "/") },
    });
    res.status(201).json(event);
  } catch (err) {
    deleteFile(req.files?.image?.[0]?.path);
    res.status(500).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  if (handleValidation(req, res)) return;

  try {
    const existing = await prisma.event.findUnique({ where: { id: Number(req.params.id) } });
    if (!existing) return res.status(404).json({ message: "Event not found" });

    const data = { ...req.body, date: new Date(req.body.date) };
    if (req.files?.image?.[0]) {
      deleteFile(existing.image);
      data.image = req.files.image[0].path.replace(/\\/g, "/");
    }

    const event = await prisma.event.update({ where: { id: Number(req.params.id) }, data });
    res.json(event);
  } catch (err) {
    deleteFile(req.files?.image?.[0]?.path);
    res.status(500).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const existing = await prisma.event.findUnique({ where: { id: Number(req.params.id) } });
    if (!existing) return res.status(404).json({ message: "Event not found" });

    deleteFile(existing.image);
    await prisma.event.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: "Event deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
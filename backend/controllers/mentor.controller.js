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

exports.validateMentor = [
  body("name").notEmpty().withMessage("Name is required").trim(),
  body("position").notEmpty().withMessage("Position is required").trim(),
];

exports.getAll = async (req, res) => {
  try {
    const mentors = await prisma.mentor.findMany({ orderBy: { name: "asc" } });
    res.json({ data: mentors, total: mentors.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const mentor = await prisma.mentor.findUnique({ where: { id: Number(req.params.id) } });
    if (!mentor) return res.status(404).json({ message: "Mentor not found" });
    res.json(mentor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.create = async (req, res) => {
  if (handleValidation(req, res)) return;
  if (!req.files?.photo?.[0])
    return res.status(422).json({ message: "Photo is required" });

  try {
    const mentor = await prisma.mentor.create({
      data: { ...req.body, photo: req.files.photo[0].path.replace(/\\/g, "/") },
    });
    res.status(201).json(mentor);
  } catch (err) {
    deleteFile(req.files?.photo?.[0]?.path);
    res.status(500).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  if (handleValidation(req, res)) return;

  try {
    const existing = await prisma.mentor.findUnique({ where: { id: Number(req.params.id) } });
    if (!existing) return res.status(404).json({ message: "Mentor not found" });

    const data = { ...req.body };
    if (req.files?.photo?.[0]) {
      deleteFile(existing.photo);
      data.photo = req.files.photo[0].path.replace(/\\/g, "/");
    }

    const mentor = await prisma.mentor.update({ where: { id: Number(req.params.id) }, data });
    res.json(mentor);
  } catch (err) {
    deleteFile(req.files?.photo?.[0]?.path);
    res.status(500).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const existing = await prisma.mentor.findUnique({ where: { id: Number(req.params.id) } });
    if (!existing) return res.status(404).json({ message: "Mentor not found" });

    deleteFile(existing.photo);
    await prisma.mentor.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: "Mentor deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
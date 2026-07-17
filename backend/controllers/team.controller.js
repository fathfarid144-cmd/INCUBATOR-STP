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

exports.validateTeam = [
  body("name").notEmpty().withMessage("Name is required").trim(),
  body("position").notEmpty().withMessage("Position is required").trim(),
];

exports.getAll = async (req, res) => {
  try {
    const teams = await prisma.team.findMany({ orderBy: { name: "asc" } });
    res.json({ data: teams, total: teams.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const team = await prisma.team.findUnique({ where: { id: Number(req.params.id) } });
    if (!team) return res.status(404).json({ message: "Team member not found" });
    res.json(team);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.create = async (req, res) => {
  if (handleValidation(req, res)) return;
  if (!req.files?.photo?.[0])
    return res.status(422).json({ message: "Photo is required" });

  try {
    const team = await prisma.team.create({
      data: { ...req.body, photo: req.files.photo[0].path.replace(/\\/g, "/") },
    });
    res.status(201).json(team);
  } catch (err) {
    deleteFile(req.files?.photo?.[0]?.path);
    res.status(500).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  if (handleValidation(req, res)) return;

  try {
    const existing = await prisma.team.findUnique({ where: { id: Number(req.params.id) } });
    if (!existing) return res.status(404).json({ message: "Team member not found" });

    const data = { ...req.body };
    if (req.files?.photo?.[0]) {
      deleteFile(existing.photo);
      data.photo = req.files.photo[0].path.replace(/\\/g, "/");
    }

    const team = await prisma.team.update({ where: { id: Number(req.params.id) }, data });
    res.json(team);
  } catch (err) {
    deleteFile(req.files?.photo?.[0]?.path);
    res.status(500).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const existing = await prisma.team.findUnique({ where: { id: Number(req.params.id) } });
    if (!existing) return res.status(404).json({ message: "Team member not found" });

    deleteFile(existing.photo);
    await prisma.team.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: "Team member deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
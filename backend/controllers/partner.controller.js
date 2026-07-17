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

exports.validatePartner = [
  body("name").notEmpty().withMessage("Name is required").trim(),
];

exports.getAll = async (req, res) => {
  try {
    const partners = await prisma.partner.findMany({ orderBy: { name: "asc" } });
    res.json({ data: partners, total: partners.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const partner = await prisma.partner.findUnique({ where: { id: Number(req.params.id) } });
    if (!partner) return res.status(404).json({ message: "Partner not found" });
    res.json(partner);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.create = async (req, res) => {
  if (handleValidation(req, res)) return;
  if (!req.files?.logo?.[0])
    return res.status(422).json({ message: "Logo is required" });

  try {
    const partner = await prisma.partner.create({
      data: { ...req.body, logo: req.files.logo[0].path.replace(/\\/g, "/") },
    });
    res.status(201).json(partner);
  } catch (err) {
    deleteFile(req.files?.logo?.[0]?.path);
    res.status(500).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  if (handleValidation(req, res)) return;

  try {
    const existing = await prisma.partner.findUnique({ where: { id: Number(req.params.id) } });
    if (!existing) return res.status(404).json({ message: "Partner not found" });

    const data = { ...req.body };
    if (req.files?.logo?.[0]) {
      deleteFile(existing.logo);
      data.logo = req.files.logo[0].path.replace(/\\/g, "/");
    }

    const partner = await prisma.partner.update({ where: { id: Number(req.params.id) }, data });
    res.json(partner);
  } catch (err) {
    deleteFile(req.files?.logo?.[0]?.path);
    res.status(500).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const existing = await prisma.partner.findUnique({ where: { id: Number(req.params.id) } });
    if (!existing) return res.status(404).json({ message: "Partner not found" });

    deleteFile(existing.logo);
    await prisma.partner.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: "Partner deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
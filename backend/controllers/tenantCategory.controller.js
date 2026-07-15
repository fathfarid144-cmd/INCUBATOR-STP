const { PrismaClient } = require("@prisma/client");
const { body, validationResult } = require("express-validator");

const prisma = new PrismaClient();

const handleValidation = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });
  return null;
};

exports.validateTenantCategory = [
  body("name").notEmpty().withMessage("Name is required").trim(),
];

exports.getAll = async (req, res) => {
  try {
    const categories = await prisma.tenantCategory.findMany({
      orderBy: { name: "asc" },
      include: { _count: { select: { tenants: true } } },
    });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const category = await prisma.tenantCategory.findUnique({
      where: { id: Number(req.params.id) },
      include: { tenants: true },
    });
    if (!category) return res.status(404).json({ message: "Category not found" });
    res.json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.create = async (req, res) => {
  if (handleValidation(req, res)) return;
  try {
    const category = await prisma.tenantCategory.create({
      data: { name: req.body.name },
    });
    res.status(201).json(category);
  } catch (err) {
    if (err.code === "P2002") {
      return res.status(409).json({ message: "Category name already exists" });
    }
    res.status(500).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  if (handleValidation(req, res)) return;
  try {
    const existing = await prisma.tenantCategory.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!existing) return res.status(404).json({ message: "Category not found" });

    const category = await prisma.tenantCategory.update({
      where: { id: Number(req.params.id) },
      data: { name: req.body.name },
    });
    res.json(category);
  } catch (err) {
    if (err.code === "P2002") {
      return res.status(409).json({ message: "Category name already exists" });
    }
    res.status(500).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const existing = await prisma.tenantCategory.findUnique({
      where: { id: Number(req.params.id) },
      include: { _count: { select: { tenants: true } } },
    });
    if (!existing) return res.status(404).json({ message: "Category not found" });

    // Cegah hapus jika masih ada tenant yang pakai category ini
    if (existing._count.tenants > 0) {
      return res.status(400).json({
        message: `Cannot delete category. ${existing._count.tenants} tenant(s) still using it.`,
      });
    }

    await prisma.tenantCategory.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: "Category deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
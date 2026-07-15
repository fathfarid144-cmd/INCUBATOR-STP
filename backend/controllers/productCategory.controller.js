const { PrismaClient } = require("@prisma/client");
const { body, validationResult } = require("express-validator");

const prisma = new PrismaClient();

const handleValidation = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });
  return null;
};

exports.validateProductCategory = [
  body("name").notEmpty().withMessage("Name is required").trim(),
];

exports.getAll = async (req, res) => {
  try {
    const categories = await prisma.productCategory.findMany({
      orderBy: { name: "asc" },
      include: { _count: { select: { products: true } } },
    });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const category = await prisma.productCategory.findUnique({
      where: { id: Number(req.params.id) },
      include: { products: true },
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
    const category = await prisma.productCategory.create({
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
    const existing = await prisma.productCategory.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!existing) return res.status(404).json({ message: "Category not found" });

    const category = await prisma.productCategory.update({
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
    const existing = await prisma.productCategory.findUnique({
      where: { id: Number(req.params.id) },
      include: { _count: { select: { products: true } } },
    });
    if (!existing) return res.status(404).json({ message: "Category not found" });

    // Cegah hapus jika masih ada produk yang pakai category ini
    if (existing._count.products > 0) {
      return res.status(400).json({
        message: `Cannot delete category. ${existing._count.products} product(s) still using it.`,
      });
    }

    await prisma.productCategory.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: "Category deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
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

exports.validateProduct = [
  body("name").notEmpty().withMessage("Name is required").trim(),
  body("description").notEmpty().withMessage("Description is required"),
  body("tenantId").isInt({ min: 1 }).withMessage("Valid tenant ID is required"),
];

exports.getAll = async (req, res) => {
  try {
    const { categoryId, tenantId } = req.query;
    const where = {};
    if (categoryId) where.categoryId = Number(categoryId);
    if (tenantId) where.tenantId = Number(tenantId);

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: { 
          category: true, 
          tenant: { select: { id: true, name: true, logo: true, phone: true, email: true, address: true, description: true } } 
        },
        orderBy: { name: "asc" },
      }),
      prisma.product.count({ where }),
    ]);

    res.json({ data: products, total });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const product = await prisma.product.findUnique({
      where: { id: Number(req.params.id) },
      include: { 
        category: true,
        tenant: true 
      },
    });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.create = async (req, res) => {
  if (handleValidation(req, res)) return;
  if (!req.files?.image?.[0])
    return res.status(422).json({ message: "Image is required" });

  try {
    const category = await prisma.productCategory.findUnique({ 
      where: { id: Number(req.body.categoryId) } 
    });
    if (!category) return res.status(404).json({ message: "Category not found" });

    const tenant = await prisma.tenant.findUnique({ 
      where: { id: Number(req.body.tenantId) } 
    });
    if (!tenant) return res.status(404).json({ message: "Tenant not found" });

    const product = await prisma.product.create({
      data: {
        ...req.body,
        categoryId: Number(req.body.categoryId),
        tenantId: Number(req.body.tenantId),
        image: req.files.image[0].path.replace(/\\/g, "/"),
      },
      include: { category: true },
    });
    res.status(201).json(product);
  } catch (err) {
    deleteFile(req.files?.image?.[0]?.path);
    res.status(500).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  if (handleValidation(req, res)) return;

  try {
    const existing = await prisma.product.findUnique({ 
      where: { id: Number(req.params.id) } 
    });
    if (!existing) return res.status(404).json({ message: "Product not found" });

    const category = await prisma.productCategory.findUnique({
      where: { id: Number(req.body.categoryId) },
    });
    if (!category) return res.status(404).json({ message: "Category not found" });

    const tenant = await prisma.tenant.findUnique({
      where: { id: Number(req.body.tenantId) },
    });
    if (!tenant) return res.status(404).json({ message: "Tenant not found" });
    
    const data = { 
      ...req.body, 
      categoryId: Number(req.body.categoryId),
      tenantId: Number(req.body.tenantId)
    };

    if (req.files?.image?.[0]) {
      deleteFile(existing.image);
      data.image = req.files.image[0].path.replace(/\\/g, "/");
    }

    const product = await prisma.product.update({ 
      where: { id: Number(req.params.id) }, 
      data, 
      include: { category: true } 
    });
    res.json(product);
  } catch (err) {
    deleteFile(req.files?.image?.[0]?.path);
    res.status(500).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const existing = await prisma.product.findUnique({ 
      where: { id: Number(req.params.id) } 
    });
    if (!existing) return res.status(404).json({ message: "Product not found" });

    deleteFile(existing.image);
    await prisma.product.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
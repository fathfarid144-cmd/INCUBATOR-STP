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

exports.validateTenant = [
  body("name").notEmpty().withMessage("Name is required").trim(),
  body("founder").notEmpty().withMessage("Founder is required").trim(),
  body("email").isEmail().withMessage("Valid email is required").normalizeEmail(),
  body("phone")
    .notEmpty().withMessage("Phone is required")
    .matches(/^[0-9+\-\s()]{7,20}$/).withMessage("Invalid phone number"),
  body("address").notEmpty().withMessage("Address is required").trim(),
  body("description").notEmpty().withMessage("Description is required"),
  body("testimonial").optional().trim(),
  body("categoryId").isInt({ min: 1 }).withMessage("Valid category ID is required"),
];

exports.getAll = async (req, res) => {
  try {
    const { categoryId } = req.query;
    const where = {};
    if (categoryId) where.categoryId = Number(categoryId);

    const [tenants, total] = await Promise.all([
      prisma.tenant.findMany({
        where,
        include: {
          category: true,
          products: true,
        },
        orderBy: { name: "asc" },
      }),
      prisma.tenant.count({ where }),
    ]);

    res.json({ data: tenants, total });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const tenant = await prisma.tenant.findUnique({
      where: { id: Number(req.params.id) },
      include: {
        category: true,
        products: { include: { category: true } },
      },
    });
    if (!tenant) return res.status(404).json({ message: "Tenant not found" });
    res.json(tenant);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.create = async (req, res) => {
  if (handleValidation(req, res)) return;
  if (!req.files?.logo?.[0])
    return res.status(422).json({ message: "Logo is required" });

  try {
    const category = await prisma.tenantCategory.findUnique({
      where: { id: Number(req.body.categoryId) },
    });
    if (!category) return res.status(404).json({ message: "Category not found" });

    const tenant = await prisma.tenant.create({
      data: {
        ...req.body,
        testimonial: req.body.testimonial || null,
        categoryId: Number(req.body.categoryId),
        logo: req.files.logo[0].path.replace(/\\/g, '/'),
      },
      include: { category: true },
    });
    res.status(201).json(tenant);
  } catch (err) {
    deleteFile(req.files?.logo?.[0]?.path);
    res.status(500).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  if (handleValidation(req, res)) return;

  try {
    const existing = await prisma.tenant.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!existing) return res.status(404).json({ message: "Tenant not found" });

    const category = await prisma.tenantCategory.findUnique({
      where: { id: Number(req.body.categoryId) },
    });
    if (!category) return res.status(404).json({ message: "Category not found" });

    const data = {
      ...req.body,
      testimonial: req.body.testimonial || null,
      categoryId: Number(req.body.categoryId),
    };

    if (req.files?.logo?.[0]) {
      deleteFile(existing.logo);
      data.logo = req.files.logo[0].path.replace(/\\/g, '/');
    }

    const tenant = await prisma.tenant.update({
      where: { id: Number(req.params.id) },
      data,
      include: { category: true },
    });
    res.json(tenant);
  } catch (err) {
    deleteFile(req.files?.logo?.[0]?.path);
    res.status(500).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const existing = await prisma.tenant.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!existing) return res.status(404).json({ message: "Tenant not found" });

    deleteFile(existing.logo);
    await prisma.tenant.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: "Tenant deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

// ── Get All Users (admin) ──────────────────────────────────────────────────

exports.getAll = async (req, res) => {
  try {
    const { search, type, page = 1, limit = 10 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const where = {};

    // Search by name or email
    if (search) {
      where.OR = [
        { nama: { contains: search } },
        { email: { contains: search } },
      ];
    }

    // Filter by role
    if (type && type !== "Semua") {
      const roleMap = { Admin: "admin", Client: "client" };
      if (roleMap[type]) {
        where.role = roleMap[type];
      }
    }

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        select: {
          id: true,
          nama: true,
          email: true,
          role: true,
          createdAt: true,
        },
        orderBy: { createdAt: "desc" },
        skip,
        take: Number(limit),
      }),
      prisma.user.count({ where }),
    ]);

    res.json({ data: users, total, page: Number(page), limit: Number(limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── Get User by ID ─────────────────────────────────────────────────────────

exports.getById = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: Number(req.params.id) },
      select: {
        id: true,
        nama: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── Delete User ────────────────────────────────────────────────────────────

exports.remove = async (req, res) => {
  try {
    const existing = await prisma.user.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!existing) return res.status(404).json({ message: "User not found" });

    // Prevent deleting yourself
    if (existing.id === req.user.id) {
      return res.status(400).json({ message: "Cannot delete your own account" });
    }

    await prisma.user.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ── Update User Role ───────────────────────────────────────────────────────

exports.updateRole = async (req, res) => {
  try {
    const { role } = req.body;
    if (!["admin", "client"].includes(role)) {
      return res.status(422).json({ message: "Role must be 'admin' or 'client'" });
    }

    const existing = await prisma.user.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!existing) return res.status(404).json({ message: "User not found" });

    const user = await prisma.user.update({
      where: { id: Number(req.params.id) },
      data: { role },
      select: { id: true, nama: true, email: true, role: true },
    });

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

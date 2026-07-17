const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

exports.getStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalArticles,
      totalEvents,
      totalMentors,
      totalTeams,
      totalPartners,
      totalTenants,
      totalProducts,
      totalCommunity,
      totalPrograms,
      recentUsers,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.article.count(),
      prisma.event.count(),
      prisma.mentor.count(),
      prisma.team.count(),
      prisma.partner.count(),
      prisma.tenant.count(),
      prisma.product.count(),
      prisma.communityInfo.count(),
      prisma.program.count(),
      prisma.user.findMany({
        select: { id: true, nama: true, email: true, role: true, createdAt: true },
        orderBy: { createdAt: "desc" },
        take: 5,
      }),
    ]);

    res.json({
      totalUsers,
      totalArticles,
      totalEvents,
      totalMentors,
      totalTeams,
      totalPartners,
      totalTenants,
      totalProducts,
      totalCommunity,
      totalPrograms,
      recentUsers,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("ibtkeren26", 10);

  const admin = await prisma.user.upsert({
    where: { email: "adminibt@gmail.com" },
    update: {},
    create: {
      nama: "Administrator IBT",
      email: "adminibt@gmail.com",
      password: hashedPassword,
      role: "admin",
    },
  });

  console.log("✅ Admin user seeded:", admin.email);
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

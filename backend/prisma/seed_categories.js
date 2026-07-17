const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Tenant Categories
  const tenantCats = ['Startup', 'UMKM', 'Teknologi', 'Kuliner', 'Fashion'];
  for (const name of tenantCats) {
    const cat = await prisma.tenantCategory.upsert({
      where: { name },
      update: {},
      create: { name },
    });
    console.log('TenantCategory:', cat.id, cat.name);
  }

  // Product Categories
  const productCats = ['Makanan & Minuman', 'Teknologi', 'Fashion', 'Kerajinan', 'Jasa'];
  for (const name of productCats) {
    const cat = await prisma.productCategory.upsert({
      where: { name },
      update: {},
      create: { name },
    });
    console.log('ProductCategory:', cat.id, cat.name);
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());

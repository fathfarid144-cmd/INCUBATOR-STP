// Fix backslash paths in all tables that store file paths
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function fixPaths() {
  const fixPath = (p) => p ? p.replace(/\\/g, '/') : p;

  // Fix tenants (logo field)
  const tenants = await prisma.tenant.findMany();
  for (const t of tenants) {
    const fixed = fixPath(t.logo);
    if (fixed !== t.logo) {
      await prisma.tenant.update({ where: { id: t.id }, data: { logo: fixed } });
      console.log(`Fixed tenant ${t.id}: ${t.logo} → ${fixed}`);
    }
  }

  // Fix products (image field)
  const products = await prisma.product.findMany();
  for (const p of products) {
    const fixed = fixPath(p.image);
    if (fixed !== p.image) {
      await prisma.product.update({ where: { id: p.id }, data: { image: fixed } });
      console.log(`Fixed product ${p.id}: ${p.image} → ${fixed}`);
    }
  }

  // Fix articles (image field)
  const articles = await prisma.article.findMany();
  for (const a of articles) {
    const fixed = fixPath(a.image);
    if (fixed !== a.image) {
      await prisma.article.update({ where: { id: a.id }, data: { image: fixed } });
      console.log(`Fixed article ${a.id}: ${a.image} → ${fixed}`);
    }
  }

  // Fix events (image field)
  const events = await prisma.event.findMany();
  for (const e of events) {
    const fixed = fixPath(e.image);
    if (fixed !== e.image) {
      await prisma.event.update({ where: { id: e.id }, data: { image: fixed } });
      console.log(`Fixed event ${e.id}: ${e.image} → ${fixed}`);
    }
  }

  // Fix mentors (photo field)
  const mentors = await prisma.mentor.findMany();
  for (const m of mentors) {
    const fixed = fixPath(m.photo);
    if (fixed !== m.photo) {
      await prisma.mentor.update({ where: { id: m.id }, data: { photo: fixed } });
      console.log(`Fixed mentor ${m.id}: ${m.photo} → ${fixed}`);
    }
  }

  // Fix partners (logo field)
  const partners = await prisma.partner.findMany();
  for (const p of partners) {
    const fixed = fixPath(p.logo);
    if (fixed !== p.logo) {
      await prisma.partner.update({ where: { id: p.id }, data: { logo: fixed } });
      console.log(`Fixed partner ${p.id}: ${p.logo} → ${fixed}`);
    }
  }

  // Fix community (image field)
  const community = await prisma.communityInfo.findMany();
  for (const c of community) {
    const fixed = fixPath(c.image);
    if (fixed !== c.image) {
      await prisma.communityInfo.update({ where: { id: c.id }, data: { image: fixed } });
      console.log(`Fixed community ${c.id}: ${c.image} → ${fixed}`);
    }
  }

  // Fix programs (image field)
  const programs = await prisma.program.findMany();
  for (const p of programs) {
    const fixed = fixPath(p.image);
    if (fixed !== p.image) {
      await prisma.program.update({ where: { id: p.id }, data: { image: fixed } });
      console.log(`Fixed program ${p.id}: ${p.image} → ${fixed}`);
    }
  }

  console.log('All paths fixed!');
}

fixPaths()
  .catch(console.error)
  .finally(() => prisma.$disconnect());

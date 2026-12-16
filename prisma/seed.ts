import { PrismaClient } from "@prisma/client";
import { defaultProducts } from "./default-products.mjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // 清空现有数据（仅开发环境）
  if (process.env.NODE_ENV !== "production") {
    console.log("Cleaning existing data...");
    await prisma.product.deleteMany();
    console.log("✓ Cleared existing products");
  }

  // 插入产品数据
  console.log("Creating products...");

  const products = await Promise.all(
    defaultProducts.map(product =>
      prisma.product.create({
        data: {
          ...product,
          specs: JSON.stringify(product.specs),
          features: JSON.stringify(product.features),
          applications: JSON.stringify(product.applications),
        },
      })
    )
  );

  console.log(`✅ Seeded ${products.length} products`);

  // 显示创建的产品信息
  products.forEach(product => {
    console.log(`   - ${product.name} (ID: ${product.id})`);
  });
}

main()
  .catch(e => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

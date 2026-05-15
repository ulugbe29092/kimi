import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 12)

  const admin = await prisma.user.upsert({
    where: { login: 'admin' },
    update: {},
    create: {
      fullName: 'Administrator',
      login: 'admin',
      password: adminPassword,
      role: 'ADMIN',
      phone: '+998901234567',
      address: 'Toshkent',
    },
  })

  // Create Boshliq
  const bossPassword = await bcrypt.hash('boss123', 12)
  const boss = await prisma.user.upsert({
    where: { login: 'boss' },
    update: {},
    create: {
      fullName: 'Boshliq',
      login: 'boss',
      password: bossPassword,
      role: 'BOSHLIQ',
      phone: '+998907654321',
    },
  })

  // Create Sotuvchi
  const sellerPassword = await bcrypt.hash('seller123', 12)
  const seller = await prisma.user.upsert({
    where: { login: 'seller' },
    update: {},
    create: {
      fullName: 'Sotuvchi',
      login: 'seller',
      password: sellerPassword,
      role: 'SOTUVCHI',
    },
  })

  // Create Omborchi
  const storePassword = await bcrypt.hash('store123', 12)
  const store = await prisma.user.upsert({
    where: { login: 'store' },
    update: {},
    create: {
      fullName: 'Omborchi',
      login: 'store',
      password: storePassword,
      role: 'OMBORCHI',
    },
  })

  // Create sample products
  const products = [
    { name: 'Suv (1.5L)', buyPrice: 1500, sellPrice: 2500 },
    { name: 'Non', buyPrice: 3000, sellPrice: 5000 },
    { name: 'Shokolad', buyPrice: 8000, sellPrice: 12000 },
    { name: 'Choy', buyPrice: 12000, sellPrice: 18000 },
    { name: 'Kofe', buyPrice: 25000, sellPrice: 35000 },
  ]

  for (const product of products) {
    await prisma.product.upsert({
      where: { name: product.name },
      update: {},
      create: {
        name: product.name,
        buyPrice: product.buyPrice,
        sellPrice: product.sellPrice,
        createdBy: admin.id,
      },
    })
  }

  console.log('✅ Seed completed!')
  console.log('Admin: admin / admin123')
  console.log('Boshliq: boss / boss123')
  console.log('Sotuvchi: seller / seller123')
  console.log('Omborchi: store / store123')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
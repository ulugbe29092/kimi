import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { searchParams } = new URL(req.url)
    const search = searchParams.get('search') || ''

    const products = await prisma.product.findMany({
      where: search ? {
        name: { contains: search, mode: 'insensitive' }
      } : undefined,
      include: {
        transactions: {
          select: { type: true, quantity: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    const productsWithStock = products.map(p => {
      const stock = p.transactions.reduce((acc, t) => 
        t.type === 'KIRIM' ? acc + t.quantity : acc - t.quantity, 0
      )
      return {
        ...p,
        stock,
        totalIncome: p.transactions.filter(t => t.type === 'KIRIM').reduce((a, t) => a + t.quantity, 0),
        totalExpense: p.transactions.filter(t => t.type === 'CHIQIM').reduce((a, t) => a + t.quantity, 0)
      }
    })

    return NextResponse.json(productsWithStock)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || !['ADMIN', 'BOSHLIQ', 'SOTUVCHI', 'OMBORCHI'].includes(session.user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    const data = await req.json()
    const product = await prisma.product.create({
      data: {
        name: data.name,
        buyPrice: data.buyPrice,
        sellPrice: data.sellPrice,
        image: data.image,
        createdBy: parseInt(session.user.id)
      }
    })

    return NextResponse.json(product)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 })
  }
}
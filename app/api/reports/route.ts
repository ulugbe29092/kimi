import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { searchParams } = new URL(req.url)
    const start = searchParams.get('start') || new Date().toISOString().split('T')[0]
    const end = searchParams.get('end') || new Date().toISOString().split('T')[0]
    const period = searchParams.get('period') || 'daily'

    const startDate = new Date(start)
    const endDate = new Date(end)
    endDate.setDate(endDate.getDate() + 1)

    const products = await prisma.product.findMany({
      include: {
        transactions: {
          where: {
            createdAt: { gte: startDate, lt: endDate }
          }
        }
      }
    })

    const productsWithStats = products.map(p => {
      const income = p.transactions.filter(t => t.type === 'KIRIM').reduce((a, t) => a + t.quantity, 0)
      const expense = p.transactions.filter(t => t.type === 'CHIQIM').reduce((a, t) => a + t.quantity, 0)
      const allTransactions = prisma.$queryRaw`
        SELECT COALESCE(SUM(CASE WHEN type = 'KIRIM' THEN quantity ELSE -quantity END), 0) as stock
        FROM transactions WHERE "productId" = ${p.id}
      `
      return {
        name: p.name,
        totalIncome: income,
        totalExpense: expense,
        stock: 0, // Will be calculated
        profit: expense * (Number(p.sellPrice) - Number(p.buyPrice))
      }
    })

    const totalIncome = productsWithStats.reduce((a, p) => a + p.totalIncome, 0)
    const totalExpense = productsWithStats.reduce((a, p) => a + p.totalExpense, 0)
    const totalProfit = productsWithStats.reduce((a, p) => a + p.profit, 0)

    return NextResponse.json({
      period,
      startDate: start,
      endDate: end,
      products: productsWithStats,
      employees: [],
      summary: {
        totalIncome,
        totalExpense,
        totalProfit,
        totalTransactions: totalIncome + totalExpense
      }
    })
  } catch (error) {
    console.error('Report error:', error)
    return NextResponse.json({ error: 'Failed to generate report' }, { status: 500 })
  }
}
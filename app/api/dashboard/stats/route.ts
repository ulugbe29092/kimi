import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    const [
      totalEmployees,
      todayAttendance,
      totalProducts,
      todayIncome,
      todayExpense,
      lowStockProducts,
      recentTransactions,
      recentNotifications
    ] = await Promise.all([
      prisma.user.count(),
      prisma.attendance.count({
        where: { date: { gte: today, lt: tomorrow } }
      }),
      prisma.product.count(),
      prisma.transaction.aggregate({
        where: { type: 'KIRIM', createdAt: { gte: today, lt: tomorrow } },
        _sum: { quantity: true }
      }).then(r => r._sum.quantity || 0),
      prisma.transaction.aggregate({
        where: { type: 'CHIQIM', createdAt: { gte: today, lt: tomorrow } },
        _sum: { quantity: true }
      }).then(r => r._sum.quantity || 0),
      prisma.$queryRaw`
        SELECT p.id, p.name,
          COALESCE(SUM(CASE WHEN t.type = 'KIRIM' THEN t.quantity ELSE -t.quantity END), 0) as stock
        FROM products p
        LEFT JOIN transactions t ON p.id = t."productId"
        GROUP BY p.id, p.name
        HAVING COALESCE(SUM(CASE WHEN t.type = 'KIRIM' THEN t.quantity ELSE -t.quantity END), 0) < 5
      `,
      prisma.transaction.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: {
          product: { select: { name: true } },
          creator: { select: { fullName: true } }
        }
      }),
      prisma.notification.findMany({
        take: 3,
        orderBy: { createdAt: 'desc' }
      })
    ])

    return NextResponse.json({
      totalEmployees,
      todayAttendance,
      totalProducts,
      todayIncome,
      todayExpense,
      lowStockCount: (lowStockProducts as any[]).length,
      lowStockProducts,
      recentTransactions,
      recentNotifications
    })
  } catch (error) {
    console.error('Dashboard stats error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
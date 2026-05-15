import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { type, items } = await req.json()

    const results = await Promise.all(
      items.map((item: any) =>
        prisma.transaction.create({
          data: {
            productId: item.productId,
            type,
            quantity: item.quantity,
            note: item.note,
            createdBy: parseInt(session.user.id)
          }
        })
      )
    )

    // Check for low stock and create notification
    for (const item of items) {
      const stock = await prisma.$queryRaw`
        SELECT COALESCE(SUM(CASE WHEN type = 'KIRIM' THEN quantity ELSE -quantity END), 0) as stock
        FROM transactions WHERE "productId" = ${item.productId}
      `

      if ((stock as any[])[0]?.stock < 5) {
        await prisma.notification.create({
          data: {
            title: 'Kam qoldiq ogohlantirish',
            body: `Mahsulot ID: ${item.productId} - qoldiq 5 tadan kam!`,
            createdBy: 1
          }
        })
      }
    }

    return NextResponse.json(results)
  } catch (error) {
    console.error('Transaction error:', error)
    return NextResponse.json({ error: 'Failed to create transaction' }, { status: 500 })
  }
}
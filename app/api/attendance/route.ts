import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || !['ADMIN', 'BOSHLIQ'].includes(session.user.role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    const { date, records } = await req.json()

    const results = await Promise.all(
      records.map((record: any) =>
        prisma.attendance.create({
          data: {
            userId: record.userId,
            date: new Date(date),
            arrivedAt: new Date(`${date}T${record.arrivedAt}`),
            leftAt: record.leftAt ? new Date(`${date}T${record.leftAt}`) : null,
            note: record.note,
            createdBy: parseInt(session.user.id)
          }
        })
      )
    )

    return NextResponse.json(results)
  } catch (error) {
    console.error('Attendance error:', error)
    return NextResponse.json({ error: 'Failed to save attendance' }, { status: 500 })
  }
}
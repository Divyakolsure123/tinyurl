import { NextResponse } from 'next/server'
import { connectToDatabase } from '@/lib/mongodb'

export async function GET() {
  try {
    // Try to connect to database to verify health
    await connectToDatabase()

    return NextResponse.json(
      {
        ok: true,
        version: '1.0',
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Health check failed:', error)
    return NextResponse.json(
      {
        ok: false,
        version: '1.0',
        error: 'Database connection failed',
      },
      { status: 503 }
    )
  }
}

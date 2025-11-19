import { NextRequest, NextResponse } from 'next/server'
import { getLinksCollection } from '@/lib/mongodb'

export async function GET(
  request: NextRequest,
  { params }: { params: { code: string } }
) {
  try {
    const code = (await Promise.resolve(params)).code
    const linksCollection = await getLinksCollection()

    const link = await linksCollection.findOne({ code })

    if (!link) {
      return NextResponse.json(
        { error: 'Link not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      _id: link._id.toString(),
      code: link.code,
      originalUrl: link.originalUrl,
      clicks: link.clicks,
      createdAt: link.createdAt.toISOString(),
      lastClicked: link.lastClicked?.toISOString() || null,
    })
  } catch (error) {
    console.error('Error fetching link:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { code: string } }
) {
  try {
    const code = (await Promise.resolve(params)).code
    const linksCollection = await getLinksCollection()

    const result = await linksCollection.deleteOne({ code })

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: 'Link not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting link:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

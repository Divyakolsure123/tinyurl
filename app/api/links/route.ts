import { NextRequest, NextResponse } from 'next/server'
import { getLinksCollection } from '@/lib/mongodb'
import { isValidUrl, isValidCode, generateCode } from '@/lib/validation'
import { ObjectId } from 'mongodb'

export async function POST(request: NextRequest) {
  try {
    const { originalUrl, customCode } = await request.json()

    // Validate URL
    if (!originalUrl || !isValidUrl(originalUrl)) {
      return NextResponse.json(
        { error: 'Invalid URL provided' },
        { status: 400 }
      )
    }

    // Generate or validate custom code
    let code = customCode || generateCode()

    if (!isValidCode(code)) {
      return NextResponse.json(
        { error: 'Code must be 6-8 alphanumeric characters' },
        { status: 400 }
      )
    }

    const linksCollection = await getLinksCollection()

    // Check if code already exists
    const existingLink = await linksCollection.findOne({ code })
    if (existingLink) {
      return NextResponse.json(
        { error: 'Code already exists' },
        { status: 409 }
      )
    }

    // Create new link
    const newLink = {
      code,
      originalUrl,
      clicks: 0,
      createdAt: new Date(),
      lastClicked: null,
    }

    const result = await linksCollection.insertOne(newLink)

    return NextResponse.json(
      {
        _id: result.insertedId,
        ...newLink,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Error creating link:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const linksCollection = await getLinksCollection()
    const links = await linksCollection
      .find({})
      .sort({ createdAt: -1 })
      .toArray()

    const formattedLinks = links.map(link => ({
      _id: link._id.toString(),
      code: link.code,
      originalUrl: link.originalUrl,
      clicks: link.clicks,
      createdAt: link.createdAt.toISOString(),
      lastClicked: link.lastClicked?.toISOString() || null,
    }))

    return NextResponse.json(formattedLinks)
  } catch (error) {
    console.error('Error fetching links:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

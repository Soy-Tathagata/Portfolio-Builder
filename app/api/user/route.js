import { NextResponse } from 'next/server'
import { auth, currentUser } from '@clerk/nextjs'
import dbConnect from '@/lib/mongodb'
import Portfolio from '@/models/Portfolio'

export async function GET() {
  try {
    const { userId } = auth()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await currentUser()
    
    return NextResponse.json({ 
      user: {
        id: user.id,
        email: user.emailAddresses[0]?.emailAddress,
        firstName: user.firstName,
        lastName: user.lastName,
        imageUrl: user.imageUrl
      }
    })
  } catch (error) {
    console.error('Error fetching user:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    const { userId } = auth()
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await dbConnect()
    
    const userData = await request.json()
    
    // Initialize portfolio if it doesn't exist
    const portfolio = await Portfolio.findOneAndUpdate(
      { userId },
      { 
        userId,
        personalDetails: {
          fullName: userData.fullName,
          email: userData.email,
          ...userData
        },
        updatedAt: new Date()
      },
      { upsert: true, new: true }
    )

    return NextResponse.json({ success: true, portfolio })
  } catch (error) {
    console.error('Error creating user portfolio:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

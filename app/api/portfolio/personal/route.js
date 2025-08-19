import { NextResponse } from 'next/server';
import { currentUser } from '@clerk/nextjs/server';
import dbConnect from '@/lib/mongodb';
import Portfolio from '@/models/Portfolio';

export async function POST(request) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    
    const data = await request.json();
    
    const portfolio = await Portfolio.findOneAndUpdate(
      { userId: user.id },
      { 
        userId: user.id,
        personalDetails: data,
        updatedAt: new Date()
      },
      { upsert: true, new: true }
    );

    return NextResponse.json({ success: true, portfolio });
  } catch (error) {
    console.error('Error saving personal details:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    
    const portfolio = await Portfolio.findOne({ userId: user.id });
    
    return NextResponse.json({ 
      personalDetails: portfolio?.personalDetails || {},
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.emailAddresses[0]?.emailAddress
      }
    });
  } catch (error) {
    console.error('Error fetching personal details:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}


import { NextResponse } from 'next/server';
import { currentUser } from '@clerk/nextjs/server';
import dbConnect from '@/lib/mongodb';
import Portfolio from '@/models/Portfolio';

export async function GET() {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    
    const portfolio = await Portfolio.findOne({ userId: user.id });
    
    return NextResponse.json({ 
      education: portfolio?.education || [] 
    });
  } catch (error) {
    console.error('Error fetching education:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    
    const educationData = await request.json();
    
    const portfolio = await Portfolio.findOneAndUpdate(
      { userId: user.id },
      { 
        userId: user.id,
        $push: { education: educationData },
        updatedAt: new Date()
      },
      { upsert: true, new: true }
    );

    return NextResponse.json({ success: true, portfolio });
  } catch (error) {
    console.error('Error adding education:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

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
    
    const stats = {
      personalDetails: !!portfolio?.personalDetails?.fullName,
      education: portfolio?.education?.length || 0,
      experience: portfolio?.experience?.length || 0,
      projects: portfolio?.projects?.length || 0,
      lastUpdated: portfolio?.updatedAt || null
    };

    return NextResponse.json({ stats });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

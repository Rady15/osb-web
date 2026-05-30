import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const consultations = await db.consultation.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ data: consultations });
  } catch (error) {
    console.error('Fetch consultations error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ أثناء جلب الطلبات' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, email, businessType } = body;

    // Basic validation
    if (!name || !phone || !email) {
      return NextResponse.json(
        { error: 'الحقول المطلوبة غير مكتملة' },
        { status: 400 }
      );
    }

    // Save to database using Prisma
    const consultation = await db.consultation.create({
      data: { name, phone, email, businessType },
    });

    return NextResponse.json(
      { success: true, data: consultation },
      { status: 201 }
    );
  } catch (error) {
    console.error('Consultation submission error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ أثناء إرسال الطلب' },
      { status: 500 }
    );
  }
}

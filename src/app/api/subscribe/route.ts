import { NextResponse } from 'next/server';
import { z } from 'zod';

const subscribeSchema = z.object({
  email: z.string().email("Invalid email address format.")
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validation = subscribeSchema.safeParse(body);
    
    if (!validation.success) {
      return NextResponse.json(
        { success: false, message: validation.error.issues[0].message },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Subscription log established."
    });
  } catch (error) {
    console.error("Subscription API error:", error);
    return NextResponse.json(
      { success: false, message: "Subspace node error." },
      { status: 500 }
    );
  }
}

import { NextResponse } from 'next/server';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address format."),
  subject: z.string().min(3, "Subject must be at least 3 characters."),
  message: z.string().min(10, "Message must be at least 10 characters.")
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validate request body
    const validation = contactSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { 
          success: false, 
          message: validation.error.issues.map(e => e.message).join(' ') 
        },
        { status: 400 }
      );
    }

    // Mock successful email delivery or database write
    return NextResponse.json({
      success: true,
      message: "Message processed successfully. Link established.",
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { success: false, message: "System failure. Please try later." },
      { status: 500 }
    );
  }
}

// app/api/contact/route.ts
import { NextRequest, NextResponse } from 'next/server'
import * as yup from 'yup'

const contactSchema = yup.object({
  name: yup.string().required(),
  company: yup.string().required(),
  email: yup.string().email().required(),
  phone: yup.string(),
  message: yup.string().required(),
  plan: yup.string().required(),
  consent: yup.boolean().required(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate input
    const validatedData = await contactSchema.validate(body)
    
    // Here you would typically:
    // 1. Send email notification
    // 2. Save to database
    // 3. Integrate with CRM
    
    // For now, just return success
    return NextResponse.json(
      { message: 'Message sent successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Contact form error:', error)
    
    if (error instanceof yup.ValidationError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      )
    }
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
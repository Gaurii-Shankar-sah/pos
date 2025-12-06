// app/api/proxy-contact/route.ts
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Get Laravel endpoint from environment variables
    const laravelEndpoint = process.env.LARAVEL_LEAD_ENDPOINT
    const laravelApiToken = process.env.LARAVEL_API_TOKEN
    
    if (!laravelEndpoint || !laravelApiToken) {
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      )
    }
    
    // Forward to Laravel backend
    const response = await fetch(laravelEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${laravelApiToken}`,
      },
      body: JSON.stringify(body),
    })
    
    if (!response.ok) {
      throw new Error(`Laravel API responded with ${response.status}`)
    }
    
    const data = await response.json()
    
    return NextResponse.json(data, { status: 200 })
  } catch (error) {
    console.error('Proxy contact error:', error)
    
    return NextResponse.json(
      { error: 'Failed to forward contact information' },
      { status: 500 }
    )
  }
}
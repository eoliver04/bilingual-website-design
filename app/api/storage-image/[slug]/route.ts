import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://asetvvqjmkeecezqzydn.supabase.co'
  const serviceKey = process.env.NEXT_PUBLIC_SUPABASE_SERVICE_KEY
  
  const imageUrl = `${supabaseUrl}/functions/v1/Conten-Redirect/${slug}`
  
  console.log('Fetching image from:', imageUrl)
  console.log('Using auth:', serviceKey ? 'Yes' : 'No')
  
  try {
    const response = await fetch(imageUrl, {
      headers: {
        'Authorization': `Bearer ${serviceKey}`,
      },
    })
    
    console.log('Response status:', response.status)
    
    if (!response.ok) {
      const errorText = await response.text()
      console.error('Error response:', errorText)
      return new NextResponse('Image not found', { status: 404 })
    }
    
    // Obtener la imagen y reenviarla
    const imageBuffer = await response.arrayBuffer()
    const contentType = response.headers.get('content-type') || 'image/jpeg'
    
    return new NextResponse(imageBuffer, {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    })
  } catch (error) {
    console.error('Error fetching image:', error)
    return new NextResponse('Error fetching image', { status: 500 })
  }
}

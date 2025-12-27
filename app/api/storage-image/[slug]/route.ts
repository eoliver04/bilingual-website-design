import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://asetvvqjmkeecezqzydn.supabase.co'
  const serviceKey = process.env.NEXT_PUBLIC_SUPABASE_SERVICE_KEY
  
  const edgeFunctionUrl = `${supabaseUrl}/functions/v1/Conten-Redirect/${slug}`
  
  console.log('Fetching from Edge Function:', edgeFunctionUrl)
  
  try {
    // Obtener headers del request original (incluyendo Range para streaming)
    const rangeHeader = request.headers.get('range')
    const headers: HeadersInit = {
      'Authorization': `Bearer ${serviceKey}`,
    }
    
    if (rangeHeader) {
      headers['Range'] = rangeHeader
    }
    
    // Llamar a la Edge Function
    const response = await fetch(edgeFunctionUrl, {
      headers,
      redirect: 'follow'
    })
    
    console.log('Response status:', response.status)
    console.log('Final URL:', response.url)
    
    if (!response.ok && response.status !== 206) { // 206 = Partial Content (streaming)
      const errorText = await response.text()
      console.error('Error response:', errorText)
      return new NextResponse('File not found', { status: 404 })
    }
    
    // Para archivos de audio, hacer streaming directo sin cargar todo en memoria
    const contentType = response.headers.get('content-type') || 'application/octet-stream'
    
    // Asegurar Content-Type correcto para archivos de audio
    let finalContentType = contentType
    if (slug.endsWith('.mp3')) {
      finalContentType = 'audio/mpeg'
    } else if (slug.endsWith('.wav')) {
      finalContentType = 'audio/wav'
    } else if (slug.endsWith('.ogg')) {
      finalContentType = 'audio/ogg'
    } else if (slug.endsWith('.m4a')) {
      finalContentType = 'audio/mp4'
    }
    
    console.log('Content-Type:', finalContentType)
    console.log('Streaming:', rangeHeader ? 'Yes (Range request)' : 'Full file')
    
    // Crear headers de respuesta
    const responseHeaders = new Headers({
      'Content-Type': finalContentType,
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'public, max-age=31536000, immutable',
    })
    
    // Copiar headers importantes del response original
    const contentLength = response.headers.get('content-length')
    const contentRange = response.headers.get('content-range')
    
    if (contentLength) responseHeaders.set('Content-Length', contentLength)
    if (contentRange) responseHeaders.set('Content-Range', contentRange)
    
    // Devolver el stream directamente (sin cargar en memoria)
    return new NextResponse(response.body, {
      status: response.status,
      headers: responseHeaders,
    })
  } catch (error) {
    console.error('Error fetching file:', error)
    return new NextResponse('Error fetching file', { status: 500 })
  }
}

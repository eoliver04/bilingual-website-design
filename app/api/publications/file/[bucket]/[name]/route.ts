import { NextResponse } from 'next/server'
import { PUBLICATION_BUCKETS, type PublicationBucket } from '@/lib/publications'

// Sirve un archivo de los buckets públicos de publicaciones, sin pasar por la tabla public_content.
const NAME_PATTERN = /^[A-Za-z0-9][A-Za-z0-9 ._()-]{0,199}$/

const CONTENT_TYPES: Record<string, string> = {
  mp3: 'audio/mpeg',
  m4a: 'audio/mp4',
  wav: 'audio/wav',
  ogg: 'audio/ogg',
  pdf: 'application/pdf',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ bucket: string; name: string }> }
) {
  const { bucket, name } = await params

  if (!PUBLICATION_BUCKETS.includes(bucket as PublicationBucket)) {
    return new NextResponse('Invalid bucket', { status: 400 })
  }

  const extension = name.split('.').pop()?.toLowerCase() || ''
  // Solo nombres simples y extensiones conocidas: evita rutas como "../otro-bucket/archivo"
  if (!NAME_PATTERN.test(name) || name.includes('..') || !CONTENT_TYPES[extension]) {
    return new NextResponse('Invalid file name', { status: 400 })
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://asetvvqjmkeecezqzydn.supabase.co'
  const publicUrl = `${supabaseUrl}/storage/v1/object/public/${bucket}/${encodeURIComponent(name)}`

  try {
    // Se reenvía Range para que el audio pueda reproducirse en streaming y adelantarse
    const range = request.headers.get('range')
    const response = await fetch(publicUrl, {
      headers: range ? { Range: range } : undefined,
      cache: 'no-store',
    })

    if (!response.ok) {
      return new NextResponse('File not found', { status: 404 })
    }

    // El tipo se decide por la extensión: algunos audios están guardados con un tipo incorrecto
    const headers = new Headers({
      'Content-Type': CONTENT_TYPES[extension],
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'public, max-age=3600',
    })
    const contentLength = response.headers.get('content-length')
    const contentRange = response.headers.get('content-range')
    if (contentLength) headers.set('Content-Length', contentLength)
    if (contentRange) headers.set('Content-Range', contentRange)

    return new NextResponse(response.body, { status: response.status, headers })
  } catch (error) {
    console.error('Error fetching publication file:', error)
    return new NextResponse('Error fetching file', { status: 500 })
  }
}

import { NextResponse } from 'next/server'
import {
  buildDocuments,
  buildRadioPrograms,
  type PublicationBucket,
  type Publications,
  type StorageFile,
} from '@/lib/publications'

// La lista se vuelve a leer de Supabase como mucho cada 5 minutos
const REVALIDATE_SECONDS = 300

async function listBucket(bucket: PublicationBucket): Promise<StorageFile[]> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://asetvvqjmkeecezqzydn.supabase.co'
  const apiKey = process.env.NEXT_PUBLIC_SUPABASE_SERVICE_KEY

  if (!apiKey) return []

  try {
    const response = await fetch(`${supabaseUrl}/storage/v1/object/list/${bucket}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: apiKey,
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ prefix: '', limit: 1000, offset: 0, sortBy: { column: 'name', order: 'asc' } }),
      next: { revalidate: REVALIDATE_SECONDS },
    })

    if (!response.ok) {
      // Un bucket que aún no existe (ej. vida-cristiana) simplemente se muestra vacío
      console.error(`No se pudo listar el bucket "${bucket}":`, response.status)
      return []
    }

    const files = await response.json()
    if (!Array.isArray(files)) return []

    // id === null son carpetas; los archivos que empiezan por "." son marcadores internos
    return files.filter((file) => file?.id && typeof file.name === 'string' && !file.name.startsWith('.'))
  } catch (error) {
    console.error(`Error listando el bucket "${bucket}":`, error)
    return []
  }
}

export async function GET() {
  // Sin clave no se puede listar: se avisa con un error en vez de mostrar la sección vacía
  if (!process.env.NEXT_PUBLIC_SUPABASE_SERVICE_KEY) {
    console.error('Falta NEXT_PUBLIC_SUPABASE_SERVICE_KEY: no se pueden listar las publicaciones')
    return NextResponse.json({ error: 'Supabase key not configured' }, { status: 500 })
  }

  const [radio, images, magazines, vidaCristiana] = await Promise.all([
    listBucket('radio'),
    listBucket('images'),
    listBucket('magazines'),
    listBucket('vida-cristiana'),
  ])

  const publications: Publications = {
    radio: buildRadioPrograms(radio, images),
    revistaLumen: buildDocuments('magazines', magazines, true),
    vidaCristiana: buildDocuments('vida-cristiana', vidaCristiana),
  }

  return NextResponse.json(publications, {
    headers: { 'Cache-Control': `public, s-maxage=${REVALIDATE_SECONDS}, stale-while-revalidate=60` },
  })
}

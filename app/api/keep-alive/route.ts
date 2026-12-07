import { NextResponse } from 'next/server'

// Vercel Cron llama a esta ruta cada 5 días (ver vercel.json) para que el proyecto
// gratuito de Supabase no se pause por inactividad. Hace una lectura mínima de la
// base de datos y no devuelve nada: siempre responde 204 vacío, pase lo que pase.
export const dynamic = 'force-dynamic'

const empty = () => new NextResponse(null, { status: 204, headers: { 'Cache-Control': 'no-store' } })

export async function GET(request: Request) {
  // Si en Vercel está definida CRON_SECRET, solo el cron (que la envía) provoca la lectura
  const cronSecret = process.env.CRON_SECRET
  if (cronSecret && request.headers.get('authorization') !== `Bearer ${cronSecret}`) {
    return empty()
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://asetvvqjmkeecezqzydn.supabase.co'
  const apiKey = process.env.NEXT_PUBLIC_SUPABASE_SERVICE_KEY

  if (apiKey) {
    try {
      const response = await fetch(`${supabaseUrl}/rest/v1/news?select=slug&limit=1`, {
        headers: { apikey: apiKey, Authorization: `Bearer ${apiKey}` },
        cache: 'no-store',
      })
      // El resultado solo queda en los logs del servidor
      if (!response.ok) console.error('Keep-alive: Supabase respondió', response.status)
    } catch (error) {
      console.error('Keep-alive: no se pudo contactar con Supabase:', error)
    }
  } else {
    console.error('Keep-alive: falta NEXT_PUBLIC_SUPABASE_SERVICE_KEY')
  }

  return empty()
}

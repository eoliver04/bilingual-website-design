import { NextResponse } from 'next/server'
import { getNews, NEWS_REVALIDATE_SECONDS } from '@/lib/news-server'

// Lista de noticias para la vista previa de la página de inicio
export async function GET() {
  try {
    const news = await getNews()
    return NextResponse.json(news, {
      headers: { 'Cache-Control': `public, s-maxage=${NEWS_REVALIDATE_SECONDS}, stale-while-revalidate=30` },
    })
  } catch (error) {
    console.error('Error cargando noticias:', error)
    return NextResponse.json({ error: 'News could not be loaded' }, { status: 500 })
  }
}

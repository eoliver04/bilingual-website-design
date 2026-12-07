import { buildNewsItem, type NewsItem, type NewsRow } from "@/lib/news"

// Las noticias se vuelven a leer de Supabase como mucho cada minuto
export const NEWS_REVALIDATE_SECONDS = 60

const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/

async function fetchNews(query: string): Promise<NewsItem[]> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://asetvvqjmkeecezqzydn.supabase.co"
  const apiKey = process.env.NEXT_PUBLIC_SUPABASE_SERVICE_KEY

  if (!apiKey) {
    throw new Error("Falta NEXT_PUBLIC_SUPABASE_SERVICE_KEY: no se pueden leer las noticias")
  }

  const response = await fetch(`${supabaseUrl}/rest/v1/news_feed?select=*&${query}`, {
    headers: { apikey: apiKey, Authorization: `Bearer ${apiKey}` },
    next: { revalidate: NEWS_REVALIDATE_SECONDS },
  })

  if (!response.ok) {
    throw new Error(`Supabase respondió ${response.status} al leer las noticias`)
  }

  const rows: NewsRow[] = await response.json()
  return rows.map((row) => buildNewsItem(row, supabaseUrl))
}

/** Noticias publicadas, de la más reciente a la más antigua. Lanza un error si no se pueden leer. */
export function getNews(): Promise<NewsItem[]> {
  return fetchNews("order=published_at.desc,slug.asc&limit=60")
}

/** Una noticia por su slug, o null si no existe. */
export async function getNewsItem(slug: string): Promise<NewsItem | null> {
  if (!SLUG_PATTERN.test(slug)) return null
  const [item] = await fetchNews(`slug=eq.${slug}&limit=1`)
  return item ?? null
}

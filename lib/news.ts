// Noticias leídas de Supabase.
//
// Para publicar una noticia:
//   1. Tabla "news": añadir una fila (slug, title, body, published_at; el inglés es opcional).
//   2. Bucket "news": subir las fotos a una carpeta con el mismo nombre que el slug.
//      Se ordenan por nombre y la primera es la portada (ej. 01.webp, 02.webp...).
// Borrar la fila (o desmarcar "published") quita la noticia. No hay que tocar este código.

export interface NewsText {
  title: string
  excerpt: string
  paragraphs: string[]
}

export interface NewsItem {
  slug: string
  /** Fecha ISO (AAAA-MM-DD) */
  publishedAt: string
  /** URLs de las fotos; la primera es la portada */
  images: string[]
  credits: string | null
  es: NewsText
  en: NewsText
}

/** Fila de la vista news_feed de Supabase */
export interface NewsRow {
  slug: string
  title: string
  body: string
  excerpt: string | null
  credits: string | null
  title_en: string | null
  body_en: string | null
  excerpt_en: string | null
  published_at: string
  images: string[] | null
}

const splitParagraphs = (body: string) =>
  body
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)

// Resumen automático: el primer párrafo, cortado en una palabra
const summarize = (paragraphs: string[], max = 190) => {
  const first = paragraphs[0] ?? ""
  if (first.length <= max) return first
  return `${first.slice(0, first.lastIndexOf(" ", max)).replace(/[,;:.]$/, "")}…`
}

const buildText = (title: string, body: string, excerpt: string | null): NewsText => {
  const paragraphs = splitParagraphs(body)
  return { title, paragraphs, excerpt: excerpt?.trim() || summarize(paragraphs) }
}

export function buildNewsItem(row: NewsRow, supabaseUrl: string): NewsItem {
  const es = buildText(row.title, row.body, row.excerpt)
  // Sin traducción se muestra el texto en español
  const en = row.title_en && row.body_en ? buildText(row.title_en, row.body_en, row.excerpt_en) : es

  return {
    slug: row.slug,
    publishedAt: row.published_at,
    credits: row.credits,
    images: (row.images ?? []).map(
      (path) => `${supabaseUrl}/storage/v1/object/public/news/${path.split("/").map(encodeURIComponent).join("/")}`,
    ),
    es,
    en,
  }
}

export function formatNewsDate(isoDate: string, language: "es" | "en") {
  const date = new Date(`${isoDate}T00:00:00Z`)
  if (isNaN(date.getTime())) return isoDate
  return new Intl.DateTimeFormat(language === "es" ? "es-ES" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date)
}

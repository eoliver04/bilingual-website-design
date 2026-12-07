// Publicaciones leídas directamente de Supabase Storage.
//
// Para publicar algo basta con subir el archivo al bucket; para quitarlo, borrarlo.
//   - Radio:          bucket "radio",          nombre D-M-AA.mp3 (ej. 22-11-26.mp3)
//   - Imagen (radio): bucket "images",         mismo nombre que el audio (ej. 22-11-26.jpg) — opcional
//   - Revista Lumen:  bucket "magazines",      PDF (ej. LumenAbr_Jun2025.pdf)
//   - Vida Cristiana: bucket "vida-cristiana", PDF
// No hace falta insertar nada en la tabla public_content ni tocar este código.

export const PUBLICATION_BUCKETS = ["radio", "images", "magazines", "vida-cristiana"] as const
export type PublicationBucket = (typeof PUBLICATION_BUCKETS)[number]

export interface LocalizedText {
  title: string
  date: string
}

export interface RadioProgram {
  name: string
  audioUrl: string
  imageUrl: string | null
  es: LocalizedText
  en: LocalizedText
}

export interface DocumentItem {
  name: string
  url: string
  es: LocalizedText
  en: LocalizedText
}

export interface Publications {
  radio: RadioProgram[]
  revistaLumen: DocumentItem[]
  vidaCristiana: DocumentItem[]
}

export interface StorageFile {
  name: string
  created_at?: string | null
}

const MONTHS_ES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"]
const MONTHS_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
// Abreviaturas admitidas en el nombre de la revista (español e inglés)
const MONTH_ABBR: Record<string, number> = {
  ene: 0, jan: 0, feb: 1, mar: 2, abr: 3, apr: 3, may: 4, jun: 5,
  jul: 6, ago: 7, aug: 7, sep: 8, set: 8, oct: 9, nov: 10, dic: 11, dec: 11,
}

const RADIO_PATTERN = /^(\d{1,2})-(\d{1,2})-(\d{2}|\d{4})\.(mp3|m4a|wav|ogg)$/i
const IMAGE_PATTERN = /^(.+)\.(png|jpe?g|webp)$/i
const LUMEN_PATTERN = /^Lumen[\s_-]*([A-Za-z]{3})[A-Za-z]*[\s_-]+([A-Za-z]{3})[A-Za-z]*[\s_-]*(\d{4})\.pdf$/i

export const fileUrl = (bucket: PublicationBucket, name: string) =>
  `/api/publications/file/${bucket}/${encodeURIComponent(name)}`

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

/** Programas de radio: solo archivos D-M-AA.ext con fecha válida, del más reciente al más antiguo. */
export function buildRadioPrograms(audioFiles: StorageFile[], imageFiles: StorageFile[]): RadioProgram[] {
  const images = new Map<string, string>()
  for (const image of imageFiles) {
    const match = image.name.match(IMAGE_PATTERN)
    if (match) images.set(match[1].toLowerCase(), image.name)
  }

  const programs: { time: number; program: RadioProgram }[] = []
  for (const file of audioFiles) {
    const match = file.name.match(RADIO_PATTERN)
    if (!match) continue

    const day = Number(match[1])
    const month = Number(match[2]) - 1
    const year = match[3].length === 2 ? 2000 + Number(match[3]) : Number(match[3])
    const date = new Date(Date.UTC(year, month, day))
    // Descarta fechas imposibles (ej. 31-2-26)
    if (date.getUTCMonth() !== month || date.getUTCDate() !== day) continue

    const baseName = file.name.replace(/\.[^.]+$/, "").toLowerCase()
    const imageName = images.get(baseName)

    programs.push({
      time: date.getTime(),
      program: {
        name: file.name,
        audioUrl: fileUrl("radio", file.name),
        imageUrl: imageName ? fileUrl("images", imageName) : null,
        es: {
          title: `En clave de fe ${day} de ${MONTHS_ES[month]}`,
          date: `${day} ${capitalize(MONTHS_ES[month].slice(0, 3))} ${year}`,
        },
        en: {
          title: `En clave de fe ${MONTHS_EN[month]} ${day}`,
          date: `${MONTHS_EN[month].slice(0, 3)} ${day}, ${year}`,
        },
      },
    })
  }

  return programs.sort((a, b) => b.time - a.time).map((entry) => entry.program)
}

/** Documentos PDF. Con `lumen` intenta leer el periodo del nombre (LumenAbr_Jun2025.pdf). */
export function buildDocuments(bucket: PublicationBucket, files: StorageFile[], lumen = false): DocumentItem[] {
  const items: { time: number; item: DocumentItem }[] = []

  for (const file of files) {
    if (!/\.pdf$/i.test(file.name)) continue

    const created = file.created_at ? new Date(file.created_at) : null
    let time = created && !isNaN(created.getTime()) ? created.getTime() : 0
    const readableName = file.name.replace(/\.pdf$/i, "").replace(/[_-]+/g, " ").trim()
    let es: LocalizedText = { title: readableName, date: created ? String(created.getUTCFullYear()) : "" }
    let en: LocalizedText = { ...es }

    const match = lumen ? file.name.match(LUMEN_PATTERN) : null
    const from = match ? MONTH_ABBR[match[1].toLowerCase()] : undefined
    const to = match ? MONTH_ABBR[match[2].toLowerCase()] : undefined
    if (match && from !== undefined && to !== undefined) {
      const year = Number(match[3])
      time = Date.UTC(year, from, 1)
      es = {
        title: `Revista Lumen - ${capitalize(MONTHS_ES[from])}–${capitalize(MONTHS_ES[to])} ${year}`,
        date: `${capitalize(MONTHS_ES[from])} ${year}`,
      }
      en = {
        title: `Lumen Magazine - ${MONTHS_EN[from]}–${MONTHS_EN[to]} ${year}`,
        date: `${MONTHS_EN[from]} ${year}`,
      }
    }

    items.push({ time, item: { name: file.name, url: fileUrl(bucket, file.name), es, en } })
  }

  return items.sort((a, b) => b.time - a.time).map((entry) => entry.item)
}

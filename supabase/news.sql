-- Noticias de la web. Aplicado en el proyecto el 2026-12-07 (migración create_news).
-- Una fila por noticia; las fotos van en el bucket "news", en una carpeta con el nombre del slug.
create table public.news (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null,
  body text not null,            -- párrafos separados por una línea en blanco
  excerpt text,                  -- opcional: si falta, se usa el inicio del primer párrafo
  credits text,
  title_en text,                 -- inglés opcional: si falta, se muestra el español
  body_en text,
  excerpt_en text,
  published_at date not null default current_date,
  published boolean not null default true,  -- false = oculta sin borrar
  created_at timestamptz not null default now()
);

alter table public.news enable row level security;

create policy "Public can read published news"
on public.news for select to anon
using (published);

-- Bucket público para las fotos
insert into storage.buckets (id, name, public) values ('news', 'news', true)
on conflict (id) do nothing;

create policy "Public can list news images"
on storage.objects for select to anon
using (bucket_id = 'news');

-- Noticias publicadas con la lista de sus fotos (ordenadas por nombre; la primera es la portada)
create view public.news_feed with (security_invoker = true) as
select
  n.slug, n.title, n.body, n.excerpt, n.credits,
  n.title_en, n.body_en, n.excerpt_en, n.published_at,
  coalesce(
    (select array_agg(o.name order by o.name)
       from storage.objects o
      where o.bucket_id = 'news'
        and o.name like n.slug || '/%'
        and o.name not like '%/.%'),
    '{}'
  ) as images
from public.news n
where n.published;

grant select on public.news to anon;
grant select on public.news_feed to anon;

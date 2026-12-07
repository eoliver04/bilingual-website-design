-- Permite a la web (rol anon) LISTAR los archivos de los buckets de publicaciones.
-- Solo lectura: no permite subir, modificar ni borrar.
-- Aplicada en el proyecto el 2026-12-07 (migración allow_public_list_publication_buckets).
create policy "Public can list publication files"
on storage.objects
for select
to anon
using (bucket_id in ('radio', 'magazines', 'images', 'vida-cristiana'));

-- Para revertir:
-- drop policy "Public can list publication files" on storage.objects;

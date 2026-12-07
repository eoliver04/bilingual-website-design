-- Insertar solo los programas nuevos; los slug que ya existan se omiten.
INSERT INTO public_content (slug, types, file_path, title, bucket)
SELECT program.slug, program.types, program.file_path, program.title, program.bucket
FROM (VALUES
	('1-11-26.mp3', 'radio', '1-11-26.mp3', 'En clave de fe 1 de noviembre 2026', 'radio'),
	('8-11-26.mp3', 'radio', '8-11-26.mp3', 'En clave de fe 8 de noviembre 2026', 'radio'),
	('15-11-26.mp3', 'radio', '15-11-26.mp3', 'En clave de fe 15 de noviembre 2026', 'radio'),
	('22-11-26.mp3', 'radio', '22-11-26.mp3', 'En clave de fe 22 de noviembre 2026', 'radio')
) AS program(slug, types, file_path, title, bucket)
WHERE NOT EXISTS (
	SELECT 1
	FROM public_content AS existing
	WHERE existing.slug = program.slug
);

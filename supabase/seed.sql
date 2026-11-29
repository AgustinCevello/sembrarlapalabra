-- =====================================================================
--  Sembrar la Palabra · contenido inicial
--
--  Correlo una vez, después de supabase/schema.sql (SQL Editor → Run).
--  Es lo mismo que tenía el sitio en src/data/ antes de pasar a Supabase.
--  Si una fila ya existe (mismo id), la deja como está.
--
--  Las imágenes que empiezan con /img/ están en la carpeta public/ del sitio.
--  Las que subas desde el panel van a Supabase Storage (bucket "imagenes").
-- =====================================================================


-- ── libros (22) ──

insert into public.libros (id, seccion, titulo, autor, descripcion, tapa_url, mercadolibre_url, enlace_url, enlace_texto, orden) values
  (1, 'destacados', 'La Biblia', null, 'La Palabra de Dios, fundamento de toda enseñanza bíblica.', '/img/tapas/biblia.webp', null, 'https://www.biblegateway.com/versions/Nueva-Version-Internacional-Biblia-NVI/', 'Ver aquí', 10),
  (2, 'destacados', 'Enseñanza Bíblica Inclusiva', null, 'Ofrece una pedagogía cristiana inclusiva que integra fe y estrategias didácticas, abordando TEA, TEL y TDAH, para que la clase bíblica promueva participación, comprensión, respeto y aprendizaje significativo para todos.', '/img/tapas/ensenanza-biblica-inclusiva.webp', 'https://www.mercadolibre.com.ar/ensenanza-biblica-inclusiva/up/MLAU3528324544', null, null, 20),
  (3, 'destacados', 'Teología Sistemática para Niños', null, 'Presenta las verdades centrales de la fe cristiana de forma clara y pedagógica, acercando a los niños al regalo de la salvación y al crecimiento espiritual con lenguaje accesible y enfoque formativo.', '/img/tapas/teologia-sistematica-para-ninos.webp', 'https://www.mercadolibre.com.ar/teologia-sistematica-para-ninos/up/MLAU3672583651?pdp_filters=item_id:MLA1608201933', null, null, 30),
  (4, 'destacados', 'Catequesis Inclusiva', null, 'Guía práctica para una catequesis accesible y significativa para todos.', '/img/tapas/catequesis-inclusiva.webp', 'https://www.mercadolibre.com.ar/catequesis-inclusiva/up/MLAU3539052223', null, null, 40),
  (5, 'otros', 'No dejes tu cerebro en la puerta', 'Josh McDowell & Bob Hostetler', null, '/img/tapas/no-dejes-tu-cerebro-en-la-puerta.webp', null, null, null, 10),
  (6, 'otros', 'Cómo desarrollar el temperamento de su hijo', 'Beverly LaHaye', null, '/img/tapas/como-desarrollar-el-temperamento-de-su-hijo.webp', null, null, null, 20),
  (7, 'otros', 'Cómo criar a los varones', 'James Dobson', null, '/img/tapas/como-criar-a-los-varones.webp', null, null, null, 30),
  (8, 'otros', 'Cómo criar a las hijas', 'James Dobson', null, '/img/tapas/como-criar-a-las-hijas.webp', null, null, null, 40),
  (9, 'otros', 'Cuentos que no son cuentos', 'José Luis y Silvia Cinalli', null, '/img/tapas/cuentos-que-no-son-cuentos.webp', null, null, null, 50),
  (10, 'otros', 'Los 5 lenguajes del amor de los niños', 'Gary Chapman & Ross Campbell', null, '/img/tapas/los-5-lenguajes-del-amor-de-los-ninos.webp', null, null, null, 60),
  (11, 'otros', 'La verdad desnuda', 'Josh McDowell', null, '/img/tapas/la-verdad-desnuda.webp', null, null, null, 70),
  (12, 'otros', 'Liderazgo generacional', 'Lucas Leys', null, '/img/tapas/liderazgo-generacional.webp', null, null, null, 80),
  (14, 'otros', 'Lo que toda mamá debe saber de sus hijos pequeños', 'Gloriana Montero', null, '/img/tapas/lo-que-toda-mama-debe-saber.webp', null, null, null, 100),
  (15, 'otros', 'Cosmovisión bíblica, qué es, por qué importa y como moldear la cosmovisión de la próxima generación.', 'Dr. Josh Mulvihill', null, '/img/tapas/cosmovision-biblica.webp', null, null, null, 110),
  (16, 'ninos', 'Enseñanza Bíblica Inclusiva', null, 'Ofrece una pedagogía cristiana inclusiva que integra fe y estrategias didácticas, abordando TEA, TEL y TDAH, para que la clase bíblica promueva participación, comprensión, respeto y aprendizaje significativo para todos.', '/img/tapas/ensenanza-biblica-inclusiva.webp', 'https://www.mercadolibre.com.ar/ensenanza-biblica-inclusiva/up/MLAU3528324544', null, null, 10),
  (17, 'ninos', 'Teología Sistemática para Niños', null, 'Presenta las verdades centrales de la fe cristiana de forma clara y pedagógica, acercando a los niños al regalo de la salvación y al crecimiento espiritual con lenguaje accesible y enfoque formativo.', '/img/tapas/teologia-sistematica-para-ninos.webp', 'https://www.mercadolibre.com.ar/teologia-sistematica-para-ninos/up/MLAU3672583651?pdp_filters=item_id:MLA1608201933', null, null, 20),
  (18, 'ninos', '1 de cada 7. Salud Mental, tecnología y neurodivergencia. Guía para acompañar a niños y adolescentes desde la familia y la fe.', null, 'Guía pastoral para que familias y líderes de la iglesia acompañen a niños y jóvenes ante crisis de salud mental, hiperconectividad y neurodivergencia, brindando un refugio seguro.', '/img/tapas/1-de-cada-7.webp', 'https://www.mercadolibre.com.ar/1-de-cada-7-salud-mental-tecnologia-y-neurodivergencia/up/MLAU4655518589?pdp_filters=item_id:MLA3763915324', null, null, 30),
  (19, 'destacados', '1 de cada 7. Salud Mental, tecnología y neurodivergencia. Guía para acompañar a niños y adolescentes desde la familia y la fe.', null, 'Guía pastoral para que familias y líderes de la iglesia acompañen a niños y jóvenes ante crisis de salud mental, hiperconectividad y neurodivergencia, brindando un refugio seguro.', '/img/tapas/1-de-cada-7.webp', 'https://www.mercadolibre.com.ar/1-de-cada-7-salud-mental-tecnologia-y-neurodivergencia/up/MLAU4655518589?pdp_filters=item_id:MLA3763915324', null, null, 50),
  (20, 'destacados', '¿Y si tengo MIEDO? Acompañemos a Mateo y Luna', null, 'Una guía tierna y práctica para acompañar a niños de 3 a 12 años frente al duelo y situaciones de miedo. Tiende puentes de conversación entre grandes y chicos para acompañar con amor y contención.', '/img/tapas/y-si-tengo-miedo-acompaniemos-a-mateo-y-luna.webp', 'https://articulo.mercadolibre.com.ar/MLA-4255099952-y-si-tengo-miedo-acompanemos-a-mateo-y-luna-_JM', null, null, 60),
  (21, 'ninos', '¿Y si tengo MIEDO? Acompañemos a Mateo y Luna', null, 'Una guía tierna y práctica para acompañar a niños de 3 a 12 años frente al duelo y situaciones de miedo. Tiende puentes de conversación entre grandes y chicos para acompañar con amor y contención.', '/img/tapas/y-si-tengo-miedo-acompaniemos-a-mateo-y-luna.webp', 'https://articulo.mercadolibre.com.ar/MLA-4255099952-y-si-tengo-miedo-acompanemos-a-mateo-y-luna-_JM', null, null, 40),
  (22, 'otros', 'Un Dios, un plan, una vida', 'Max Lucado', null, '/img/tapas/un-dios-un-plan-una-vida.webp', null, null, null, 120),
  (23, 'otros', 'YO SOY: 40 razones para confiar en Dios', 'Diane Stortz', null, '/img/tapas/yo-soy-40-razones-para-confiar-en-Dios.webp', null, null, null, 130)
on conflict (id) do nothing;

select setval(pg_get_serial_sequence('public.libros', 'id'), (select coalesce(max(id), 1) from public.libros));


-- ── recursos (19) ──

insert into public.recursos (id, seccion, titulo, descripcion, archivos, icono, orden) values
  (1, 'inclusion', 'Semáforo de las Emociones', 'Ayuda a reconocer, expresar y regular emociones, favoreciendo autocontrol, comunicación respetuosa y clima seguro para aprender juntos en diversidad inclusiva.', '[{"label": "", "fileId": "1sT9O878Cnmgno-INMYIx3vsaBORzNgQr"}]'::jsonb, 'semaforo', 10),
  (2, 'inclusion', 'Autorregulación', 'Capacidad para reconocer estados internos, ajustar conductas y emociones, sostener la atención y responder adecuadamente a las demandas del entorno educativo inclusivo.', '[{"label": "", "fileId": "1pXuEmUXSFQbcOktTyo5wM6DFzAfP6niL"}]'::jsonb, 'cerebro', 20),
  (3, 'inclusion', 'Pictogramas', 'Apoyos visuales que facilitan comprensión, anticipación y comunicación, reduciendo ansiedad, mejorando autonomía y participación en clases inclusivas para todos los estudiantes.', '[{"label": "", "fileId": "1WtUtOhfz-Hwqz5E6auQ8kQst-OTuSsiN"}]'::jsonb, 'imagen', 30),
  (4, 'inclusion', 'Links Útiles', 'Plataforma de referencia en comunicación aumentativa y alternativa. Herramienta para traducir textos a pictogramas. Recursos para educación inclusiva. Sitio educativo orientado a necesidades especiales.', '[{"label": "", "fileId": "17pDHjE5LJcIPZcT85pyWP6sAnbMqQ0tV"}]'::jsonb, 'enlace', 40),
  (5, 'inclusion', 'Ejemplo de Programa para Escuela Bíblica', 'Un programa ideal es aquel que puede adaptarse a las necesidades y realidades de los chicos, los recursos existentes y que se planifica intencional y progresivamente y se va evaluando y adaptando. Puede haber muchos tipos de programas, aquí va uno a modo de ejemplo.', '[{"label": "General", "fileId": "1wpfQOlkKpOgmwX38baxh0LmoxKLGd4z1"}, {"label": "4 y 5 años", "fileId": "1J8EKJ7MOryVMpkc64z5zgvSPn7AQ76NM"}, {"label": "6 a 8 años", "fileId": "1ikkXYYIm-tiLlEtCINg-MnjmKgGqJ-hl"}, {"label": "9 a 10 años", "fileId": "11sUOMfpKfhP_WQ5RIfmAAkQf-W70jkId"}, {"label": "Preadolescentes", "fileId": "1ryxSlDCN0RqdUTdHnz_XwMugk-J7Wq76"}]'::jsonb, 'calendario', 50),
  (6, 'inclusion', 'Visuales para "La Creación"', 'Génesis 1:1-2:3. Visuales para clases con y sin niños con TEA/TDAH. Visuales para colorear o crear rompecabezas o ilustrar los 7 días de la Creación. Dinámica "encontrar las diferencias".', '[{"label": "La Creación visual limpia", "fileId": "1V5Cwdv_Ao_8LDIXNu7zU9ja2JrSRYbld"}, {"label": "Las 4 diferencias", "fileId": "17A99ACmUVpCNQ-DXMkXcWgIMa60gi7oQ"}, {"label": "La Creación", "fileId": "1BKepS8Ufp8ixRuPfyEmL_C6cuARTnr0c"}, {"label": "Las 10 diferencias", "fileId": "1vCQV2FVPDTc67PB9QUMN7ggG3K1eelA4"}, {"label": "Imágen cargada VS limpia", "fileId": "1c5ltRbFdZpEOW6zlyMDbRZWb8j5Waxb7"}, {"label": "Ilustración color peques", "fileId": "13mPGbN9_3IKGp8-VMPxxrqETkTCalmD7"}]'::jsonb, 'paleta', 60),
  (7, 'jovenes', 'Santidad', 'Clases para Jóvenes sobre la Santidad.', '[{"label": "Clase 1", "fileId": "1Mothv-so7Uc1eKRq92UzQLo8Bwo4aDuo"}, {"label": "Clase 2 y 3", "fileId": "1ptuxPdulAaCY_pcYiD7yOjnht1WTnZqS"}]'::jsonb, 'destellos', 10),
  (8, 'jovenes', 'Uzías', 'Uzías enseña que buscar a Dios trae bendición, pero el orgullo y la autosuficiencia llevan a la caída; la humildad y obediencia sostienen una vida fiel.', '[{"label": "", "fileId": "1S7p2NGGZ8nyZNvOkZeznzhlUQvHzLGuL"}]'::jsonb, 'corona', 20),
  (9, 'jovenes', 'José', 'La vida de José enseña a los jóvenes fidelidad a Dios en la adversidad, dominio propio, perseverancia, perdón y confianza en la providencia divina, aun cuando los planes parecen frustrarse o injustos.', '[{"label": "", "fileId": "1b-UVwl5MfpKfe7Dsc6mxB0G_UaJYIear"}]'::jsonb, 'llave', 30),
  (10, 'jovenes', 'Pedro', 'La vida de Pedro enseña a los jóvenes que la fe puede flaquear, el miedo puede negar a Cristo, pero el arrepentimiento sincero restaura y renueva el llamado.', '[{"label": "", "fileId": "1xI_00YiBwzDqgfcs2HR7EZy2-qHawVoU"}]'::jsonb, 'pez', 40),
  (11, 'jovenes', 'Daniel', 'La vida de Daniel enseña a los jóvenes fidelidad a Dios en convicción y carácter, valentía para resistir presión, integridad constante y confianza en Dios aun en riesgo y persecución.', '[{"label": "", "fileId": "1SlPJbGjVC8ZQfsiKq4jYfHZ90QUbBFp9"}]'::jsonb, 'escudo', 50),
  (12, 'jovenes', 'Nuestra vida en Redes (Fachada digital)', '¿Vives o Publicas? Desmascarando la mentira de las redes sociales.
Más allá del "Like": Encontrando nuestra identidad fuera de la pantalla.', '[{"label": "", "fileId": "1wy-mBpUDbYl-UsM5afKSjQPLwymeVfuj"}]'::jsonb, 'celular', 60),
  (13, 'problematicas', 'Protocolo de protección infantil para Iglesias. Sociedad Bíblica Argentina', null, '[{"label": "", "fileId": "17EPUL0m742ROqxJpF5RlDcLfFZCX6lQD"}]'::jsonb, 'megafono', 10),
  (14, 'problematicas', 'Recursos para prevención de abuso sexual infantil', null, '[{"label": "", "fileId": "1x5fH199WaHLWjzmaee9m0b5Larf78-Tp"}]'::jsonb, 'corazon', 20),
  (15, 'problematicas', 'Protocolo para iglesias. Prevención e intervención: Abuso sexual infantil', null, '[{"label": "", "fileId": "1nvJEwhd4VEQHUK080pDXgzbhWO8aBgee"}]'::jsonb, 'documento-check', 30),
  (16, 'problematicas', 'Maternidad', null, '[{"label": "", "fileId": "12YpnwO4bMK-P8YOqyUXeT_Bi7ZD-o3tk"}]'::jsonb, '/img/iconos/maternidad.webp', 40),
  (17, 'problematicas', 'Hiperconectividad', null, '[{"label": "", "fileId": "1tRE6vgw8G-BAjbZl_KFedh-Smvu219cH"}]'::jsonb, '/img/iconos/hiperconectividad.webp', 50),
  (18, 'problematicas', 'Inteligencia Artificial', null, '[{"label": "", "fileId": "1v5BE_mxrOMD_maH9cu-9Xs3O3A76qh-Y"}]'::jsonb, '/img/iconos/inteligencia-artificial.webp', 60),
  (19, 'problematicas', 'ESI y Fe Cristiana', null, '[{"label": "", "fileId": "1gxbGplb33CFn8aKsBoC9O2cHnzekcdV4"}]'::jsonb, '/img/iconos/esi-y-fe-cristiana.webp', 70)
on conflict (id) do nothing;

select setval(pg_get_serial_sequence('public.recursos', 'id'), (select coalesce(max(id), 1) from public.recursos));


-- ── talleres (4) ──

insert into public.talleres (id, tipo, titulo, descripcion, foto_url, propuesta_url, propuesta_label, orden) values
  (1, 'taller', 'Taller de Enseñanza Bíblica Inclusiva: Estrategias Prácticas para el Aula', 'Un espacio de capacitación intensiva centrado en transformar la teoría en práctica. Este taller no solo ofrece un marco de referencia sobre las necesidades en el neurodesarrollo y la importancia del acompañamiento familiar, sino que se sumerge en la pedagogía adaptada y las herramientas didácticas concretas para que cada niño pueda participar activamente en la comunidad de fe. Con el marco del libro "Enseñanza Bíblica Inclusiva" como referencia, se comparten experiencias prácticas de adaptabilidad.', '/img/talleres/taller-estrategias-practicas.webp', 'https://drive.google.com/file/d/1VV6N1pVjjX8y1NCxVTyo0saWYrtZUIRA/view?usp=sharing', 'Ver Propuesta', 10),
  (2, 'taller', 'Taller Enseñanza Bíblica Inclusiva', 'Un espacio de capacitación diseñado para brindar herramientas prácticas y perspectivas empáticas que permitan integrar plenamente a niños, niñas y familias con necesidades especiales dentro de la comunidad de fe. Este taller busca ampliar la mirada sobre la neurodiversidad, promoviendo un ambiente donde todos puedan aprender y participar plenamente.', '/img/talleres/taller-ensenanza-biblica-inclusiva.webp', 'https://drive.google.com/file/d/1Quya9lLIUDe6CsP8fx5j4lRz9lopRk4O/view?usp=sharing', null, 20),
  (3, 'taller', 'Prevención, Detección y Abordaje del Abuso Sexual Infantil (ASI)', 'Un espacio de capacitación fundamental diseñado para concientizar, prevenir y brindar herramientas concretas de actuación ante el Abuso Sexual Infantil. Este taller busca transformar nuestras congregaciones en entornos seguros y protectores, capacitando a la comunidad para identificar señales de alerta, actuar conforme a la ley y acompañar el dolor con una perspectiva de justicia, sanidad y reparación integral para los niños, niñas y adolescentes.', '/img/talleres/taller-prevencion-asi.webp', 'https://drive.google.com/file/d/1q6yLHI1Z4_sG1A6DV8YZwls3Si0tvT_m/view?usp=sharing', null, 30),
  (4, 'capacitacion', 'Capacitación para Líderes, Maestros y Padres', 'Te invitamos a una Capacitación para Líderes y Maestros de Enseñanza Bíblica que integra formación pedagógica y profundidad espiritual. Dictada por una Licenciada en Gestión Educativa, con amplia trayectoria docente y experiencia en capacitación, la propuesta busca fortalecer el llamado del maestro, el sentido del servicio y la transmisión fiel del mensaje bíblico, aportando herramientas para enseñar con claridad, convicción y coherencia entre fe, vida y práctica educativa.', '/img/talleres/capacitacion-lideres.webp', 'https://drive.google.com/file/d/1esOi-vsh-X9oQCZJMT3YQjtBOdRN5IDj/view?usp=sharing', null, 40)
on conflict (id) do nothing;

select setval(pg_get_serial_sequence('public.talleres', 'id'), (select coalesce(max(id), 1) from public.talleres));

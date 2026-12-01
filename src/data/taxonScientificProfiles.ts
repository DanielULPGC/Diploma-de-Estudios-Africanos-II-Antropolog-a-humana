export interface TaxonScientificProfile {
  /** Holotipos, parátipos o especímenes fósiles clave con siglas de catálogo */
  holotipoYFosiles: string;
  /** Capacidad craneal estimada (cm³) y rasgos morfológicos diagnósticos (cráneo, dentición, postcráneo) */
  morfologiaYCapacidad: string;
  /** Métodos geocronológicos aplicados, paleoambiente y reconstrucción dietética/isotópica */
  datacionYAmbiente: string;
  /** Industria lítica, conducta técnica o ausencia de cultura material lítica documentada */
  culturaMaterial: string;
  /** Debate científico y taxonómico vigente en la literatura primaria */
  debateCientifico: string;
}

export const TAXON_SCIENTIFIC_PROFILES: Record<string, TaxonScientificProfile> = {
  proconsul: {
    holotipoYFosiles:
      'KNM-RU 7290 (cráneo parcial de la isla de Rusinga, Kenia) y esqueleto parcial KNM-RU 2036 (P. heseloni); serie de Songhor y Koru.',
    morfologiaYCapacidad:
      'Volumen endocraneal ~150–180 cm³ (masa corporal 10–50 kg según especie). Ausencia de cola (carácter derivado de hominoideos), molares bunodontos con esmalte fino y postcráneo cuadrúpedo arbóreo sin especialización suspensoria.',
    datacionYAmbiente:
      'Datación K-Ar y 40Ar/39Ar en tobas volcánicas del Mioceno inferior (23–14 Ma) del lago Victoria; bosques tropicales estacionales y selvas de galería; dieta predominantemente frugívora (C3).',
    culturaMaterial:
      'Sin industria lítica; conducta ecológica comparable a primates catarrinos frugívoros del Mioceno temprano.',
    debateCientifico:
      'Se discute si representa un hominoideo troncal (stem hominoid) previo a la divergencia hilobátidos–homínidos y cómo delimitar sus especies respecto al género Ekembo.',
  },
  morotopithecus: {
    holotipoYFosiles:
      'UMP 62-11 (paladar y maxilar de Moroto II, Uganda), vértebra lumbar UMP 67-28 y fémur proximal MUZM 80.',
    morfologiaYCapacidad:
      'Vértebra lumbar rígida con apófisis transversas dorsales y cavidad glenoidea escapular orientada cranealmente, compatibles con postura ortógrada y trepa vertical temprana; dentición con esmalte moderadamente grueso.',
    datacionYAmbiente:
      '40Ar/39Ar en niveles basálticos de Moroto (~20,6 Ma) y análisis de fitolitos/paleosuelos (Peppe et al., 2023) que documentan bosques abiertos estacionales con gramíneas C4 mucho antes de lo supuesto.',
    culturaMaterial:
      'Sin registro tecnológico; su interés radica en la evolución biomecánica temprana del tronco ortógrado.',
    debateCientifico:
      'Algunos autores lo consideran sinónimo de Afropithecus turkanensis o cuestionan la edad precisa de 20,6 Ma; la evolución independiente (homoplasia) del plan corporal ortógrado sigue en debate.',
  },
  dryopithecus: {
    holotipoYFosiles:
      'MNHN AC 36 (mandíbula de Saint-Gaudens, Francia, holotipo descrito por Lartet en 1856) y restos del Vallès-Penedès y Rudabánya.',
    morfologiaYCapacidad:
      'Capacidad craneal ~300–330 cm³; molares con patrón Y-5 y esmalte relativamente delgado, rostro ortognato ligero y extremidades anteriores alargadas adaptadas a locomoción suspensoria debajo de las ramas.',
    datacionYAmbiente:
      'Bioestratigrafía de mamíferos (MN 9) y magnetostratigrafía del Mioceno medio-superior europeo (12–9 Ma); bosques subtropicales húmedos perennifolios; dieta frugívora blanda (C3).',
    culturaMaterial:
      'Sin registro lítico; clave para contextualizar la radiación eurasiática de homínidos del Mioceno.',
    debateCientifico:
      'Debate sobre si los driopitecinos europeos constituyen homínidos troncales o un clado hermano de los homininos africanos que habría protagonizado un retorno evolutivo a África («Back to Africa»).',
  },
  pierolapithecus: {
    holotipoYFosiles:
      'IPS 21350 («Pau», esqueleto parcial con cráneo facial, tórax, muñeca, vértebras y pelvis de Barranc de Can Vila 1, Els Hostalets de Pierola, Barcelona).',
    morfologiaYCapacidad:
      'Tórax ancho y plano anteroposteriormente, escápula dorsal y muñeca sin contacto directo cúbito-pisiforme (ortogradía), combinados con falanges relativamente cortas (apoyo palmar, sin braquiación plena); esmalte molar grueso.',
    datacionYAmbiente:
      'Magnetostratigrafía y biocronología de micromamíferos (12,5–11,9 Ma, Mioceno medio); bosque templado-subtropical húmedo con frugivoría y consumo estacional de alimentos duros.',
    culturaMaterial:
      'Sin registro tecnológico; referencia fundamental para reconstruir el mosaico postcraneal del último ancestro común de los grandes simios.',
    debateCientifico:
      'Se discute si ocupa una posición basal respecto a todos los grandes simios actuales (Hominidae) o específicamente vinculada a la subfamilia Homininae.',
  },
  anoiapithecus: {
    holotipoYFosiles:
      'IPS 43000 («Lluc», cara parcial y mandíbula de Abocador de Can Mata, Els Hostalets de Pierola, Cataluña).',
    morfologiaYCapacidad:
      'Rostro marcadamente ortognato (poco proyectado), abertura piriforme ancha y senos maxilares reducidos, junto con esmalte dental grueso adaptado a frutos duros y semillas.',
    datacionYAmbiente:
      'Magnetostratigrafía y correlaciones bioestratigráficas de la cuenca del Vallès-Penedès (~11,9 Ma); ambientes boscosos cálidos del Mioceno medio ibérico.',
    culturaMaterial:
      'Sin cultura material; aporta datos sobre la plasticidad facial de los homínidos miocenos europeos.',
    debateCientifico:
      'Parte de la comunidad lo considera una especie diferenciada de Dryopithecus o Pierolapithecus (lumpers vs. splitters) dado el tamaño reducido de la muestra fósil.',
  },
  nakalipithecus: {
    holotipoYFosiles:
      'KNM-NA 46400 (fragmento mandibular derecho con M1–M3, holotipo) y once dientes aislados de la formación Nakali, valle del Rift de Kenia.',
    morfologiaYCapacidad:
      'Molares grandes con esmalte grueso y cúspides bajas, morfología dental próxima a Ouranopithecus macedoniensis; tamaño corporal estimado próximo al de una hembra de gorila.',
    datacionYAmbiente:
      '40Ar/39Ar en tobas de la formación Nakali (9,9–9,8 Ma); paleoambiente de bosque abierto y sabana arbolada estacional con dieta de alimentos duros y fibrosos.',
    culturaMaterial:
      'Sin industria lítica; clave para rellenar el vacío fósil africano del Mioceno tardío (10–7 Ma).',
    debateCientifico:
      'Refuerza el origen africano del último ancestro común de gorilas, chimpancés y humanos frente a la hipótesis de un origen exclusivamente eurasiático.',
  },
  chororapithecus: {
    holotipoYFosiles:
      'CHO-BT 4 (M2 superior derecho, holotipo) y ocho piezas dentales aisladas de Beticha, formación Chorora, depresión de Afar (Etiopía).',
    morfologiaYCapacidad:
      'Molares de gran tamaño con crestas cortantes desarrolladas y esmalte moderadamente grueso, interpretados como una adaptación inicial hacia dietas folívoras fibrosas similar al linaje de los gorilas.',
    datacionYAmbiente:
      '40Ar/39Ar y paleomagnetismo revisados en 2016 (~8,0 Ma, frente a la estimación inicial de 10–10,5 Ma); ambientes lacustres y boscosos del Mioceno superior etíope.',
    culturaMaterial:
      'Sin registro tecnológico; punto de calibración fósil para relojes moleculares.',
    debateCientifico:
      'Su asignación directa al linaje troncal de Gorilla es debatida por basarse únicamente en dientes aislados; su redatación a ~8 Ma armoniza mejor con las estimaciones genómicas de divergencia gorila–humano.',
  },
  graecopithecus: {
    holotipoYFosiles:
      'Mandíbula de Pyrgos Vassilissis (Atenas, Grecia, holotipo, 1944) y un premolar superior aislado (P4) de Azmaka (Bulgaria).',
    morfologiaYCapacidad:
      'Microtomografía (micro-CT) muestra raíces parcialmente fusionadas en el P4 inferior y reducción de raíces caninas, interpretadas por sus descriptores como rasgos derivados compartidos con homininos.',
    datacionYAmbiente:
      'Magnetostratigrafía y datación de polvo sahariano en sedimentos de 7,24–7,18 Ma (Messiniense); sabana mediterránea árida con flora C4 incipiente.',
    culturaMaterial:
      'Sin industria lítica ni evidencia postcraneal.',
    debateCientifico:
      'Propuesta sumamente controvertida: la mayoría de paleoantropólogos considera que la fusión radicular en una sola mandíbula y un premolar es insuficiente para desplazar el origen de la tribu Hominini fuera de África.',
  },
  sahelanthropus: {
    holotipoYFosiles:
      'TM 266-01-060-1 («Toumaï», cráneo casi completo, holotipo), mandíbulas y dientes de Toros-Menalla (desierto de Djurab, Chad), más fémur TM 266-01-063 y dos cúbitos.',
    morfologiaYCapacidad:
      'Capacidad craneal ~360–370 cm³; rostro relativamente plano, toro supraorbitario muy marcado, caninos pequeños con desgaste apical (sin complejo cortante C/P3) y foramen magnum en posición anterior.',
    datacionYAmbiente:
      'Datación cosmogénica 10Be/9Be y bioestratigrafía de fauna (~7,2–6,8 Ma); mosaico de lago paleochadiano, bosques de galería y sabana abierta; dieta mixta de predominio C3.',
    culturaMaterial:
      'Sin industria lítica; clave en el debate sobre el bipedismo basal en el límite Mioceno–Plioceno.',
    debateCientifico:
      'Debate intenso tras el análisis del fémur TM 266-01-063 (Daver et al., 2022 vs. Macchiarelli et al., 2020): se discute si era bípedo habitual o un cuadrúpedo arbóreo cercano al último ancestro común Pan–Homo.',
  },
  orrorin: {
    holotipoYFosiles:
      'BAR 1000\'00 (mandíbula, holotipo), fémures proximales BAR 1002\'00, BAR 1003\'00 y BAR 1215\'00, húmero y falange manual de la formación Lukeino (colinas Tugen, Kenia).',
    morfologiaYCapacidad:
      'Cráneo desconocido; cuello femoral largo y anteroposteriormente comprimido con engrosamiento cortical inferior (rasgo biomecánico de bipedismo) y falange curvada que indica trepa arbórea conservada; molares pequeños con esmalte grueso.',
    datacionYAmbiente:
      '40Ar/39Ar en lavas y tobas de Lukeino (6,1–5,7 Ma) y paleomagnetismo; bosques secos perennifolios y márgenes abiertos; dieta omnívora-frugívora.',
    culturaMaterial:
      'Sin registro lítico; demuestra que el bipedismo emergió en entornos arbolados y no exclusivamente en sabanas abiertas.',
    debateCientifico:
      'Sus descriptores lo propusieron como ancestro directo de Homo desplazando a Australopithecus, hipótesis rechazada mayoritariamente; se discute su relación exacta con Ardipithecus.',
  },
  ardipithecus: {
    holotipoYFosiles:
      'ARA-VP-6/1 (dentición, holotipo) y ARA-VP-6/500 («Ardi», esqueleto parcial femenino de ~45 % completo, con cráneo, pelvis, manos y pies) de Aramis, Middle Awash (Etiopía).',
    morfologiaYCapacidad:
      'Capacidad craneal ~300–350 cm³; estatura ~1,20 m y ~50 kg. Pelvis superior corta y ancha (bípeda facultativa) combinada con hallux (dedo gordo del pie) oponible y brazos largos sin nudilleo; caninos reducidos con bajo dimorfismo sexual.',
    datacionYAmbiente:
      '40Ar/39Ar en las tobas Gàala y Daam Aatu (4,4 Ma); bosque cerrado y ribereño con fauna forestal; análisis isotópicos δ¹³C revelan dieta mayoritariamente C3 (~85–90 %).',
    culturaMaterial:
      'Sin herramientas líticas; sugiere un cambio conductual temprano vinculado a la reducción de la agresión canina y la cooperación.',
    debateCientifico:
      'Cuestiona el modelo del ancestro chimpancé-like (White et al., 2009); críticos debaten el grado real de bipedismo terrestre y si Ardipithecus es un hominino basal o un simio mioceno tardío divergente.',
  },
  kadabba: {
    holotipoYFosiles:
      'ALA-VP-2/10 (mandíbula derecha, holotipo), piezas dentales de Asa Koma y falange podal AME-VP-1/71 de Amba East, Middle Awash (Etiopía).',
    morfologiaYCapacidad:
      'Caninos superiores algo más primitivos que en Ar. ramidus con ligero contacto funcional con el P3, pero falange proximal del pie con superficie articular orientada dorsalmente, compatible con despegue bípedo.',
    datacionYAmbiente:
      '40Ar/39Ar en basaltos y tobas de Middle Awash (5,8–5,2 Ma); mosaico de bosques húmedos y praderas arboladas junto a cursos fluviales.',
    culturaMaterial:
      'Sin industria lítica documentada.',
    debateCientifico:
      'Inicialmente clasificado como subespecie de Ar. ramidus y elevado a especie en 2004; algunos autores plantean agrupar Sahelanthropus, Orrorin y Ardipithecus en un mismo género basal.',
  },
  anamensis: {
    holotipoYFosiles:
      'KNM-KP 29281 (mandíbula de Kanapoi, holotipo), tibia KNM-KP 29285 (evidencia inequívoca de bipedismo) y cráneo casi completo MRD-VP-1/1 de Woranso-Mille (Etiopía, 2019).',
    morfologiaYCapacidad:
      'Capacidad craneal ~365–370 cm³ (MRD); rostro prognato, arcos cigomáticos proyectados, mandíbula con hileras dentales paralelas y tibia distal con articulación perpendicular al eje de carga (bipedismo obligado).',
    datacionYAmbiente:
      '40Ar/39Ar en Kanapoi, Allia Bay y Woranso-Mille (4,2–3,8 Ma); bosques de galería rodeados de matorral seco y sabana; dieta predominante C3 con incorporación incipiente de recursos abrasivos.',
    culturaMaterial:
      'Sin industria lítica asociada.',
    debateCientifico:
      'El hallazgo de MRD (3,8 Ma) confirmó un solapamiento cronológico de al menos 100.000 años con Au. afarensis, poniendo en duda la anagénesis lineal simple entre ambas especies.',
  },
  afarensis: {
    holotipoYFosiles:
      'LH 4 (mandíbula de Laetoli, holotipo), AL 288-1 («Lucy», ~40 % del esqueleto), DIK-1-1 («Selam», infante de Dikika), AL 333 («Primera Familia») y las icnitas bípedas de Laetoli (Tanzania, 3,66 Ma).',
    morfologiaYCapacidad:
      'Capacidad craneal 380–550 cm³ (media ~445 cm³); marcado dimorfismo sexual en talla (1,05–1,50 m). Pelvis en cuenco, fémur con ángulo bicondilar y pie con arco longitudinal (bipedismo pleno), manteniendo escápula craneal y falanges curvadas.',
    datacionYAmbiente:
      '40Ar/39Ar en Hadar, Dikika, Woranso-Mille y Laetoli (3,9–2,9 Ma); ambientes muy variables desde bosques ribereños hasta sabanas abiertas; isótopos δ¹³C muestran ampliación dietética mixta C3/C4.',
    culturaMaterial:
      'Sin industria lítica inequívocamente asociada, aunque las marcas debatidas en huesos de Dikika (~3,39 Ma) y la industria de Lomekwi 3 (~3,3 Ma) coexisten en su ventana temporal.',
    debateCientifico:
      'Se debate el peso real de la locomoción arbórea residual, la estructura social deducida del dimorfismo sexual y si es el ancestro directo de Homo o un taxón hermano junto a Au. deyiremeda y K. platyops.',
  },
  deyiremeda: {
    holotipoYFosiles:
      'BRT-VP-3/1 (maxilar izquierdo, holotipo) y mandíbulas BRT-VP-3/14 y WYT-VP-2/10 de Burtele y Waytaleyta, Woranso-Mille (Etiopía).',
    morfologiaYCapacidad:
      'Rostro más plano y mandíbula más robusta que en Au. afarensis, con dientes anteriores más pequeños y esmalte grueso; asociado geográficamente al pie de Burtele (BRT-VP-2/73), que conserva un hallux oponible.',
    datacionYAmbiente:
      '40Ar/39Ar y paleomagnetismo (3,5–3,3 Ma) en sedimentos fluvio-lacustres de Afar; mosaico de bosques ribereños y matorral.',
    culturaMaterial:
      'Sin industria lítica directamente vinculada.',
    debateCientifico:
      'Demuestra diversidad taxonómica contemporánea a Au. afarensis en el Plioceno medio; críticos discuten si sus diferencias anatómicas superan el rango de variación intrapoblacional de afarensis.',
  },
  platyops: {
    holotipoYFosiles:
      'KNM-WT 40000 (cráneo distorsionado de Lomekwi, cuenca oeste del lago Turkana, Kenia, holotipo) y maxilar KNM-WT 38350.',
    morfologiaYCapacidad:
      'Rostro subnasal notablemente plano (ortognato), región cigomática anteriorizada y molares relativamente pequeños en comparación con Au. afarensis; capacidad craneal estimada ~400–450 cm³.',
    datacionYAmbiente:
      '40Ar/39Ar en la toba Tulu Bor y niveles de Kataboi (3,5–3,3 Ma); márgenes lacustres y sabanas arboladas del Turkana.',
    culturaMaterial:
      'Coetáneo y geográficamente coincidente con Lomekwi 3 (~3,3 Ma, industria lomekwiense de grandes lascas sobre yunque), aunque no hay asociación directa fósil–artefacto.',
    debateCientifico:
      'Controversia sobre cuánto de la morfología facial plana de KNM-WT 40000 se debe a la deformación tafonómica por matriz expandida (White, 2003) frente a una verdadera divergencia genérica (Spoor et al., 2010).',
  },
  bahrelghazali: {
    holotipoYFosiles:
      'KT 12/H1 («Abel», sínfisis mandibular con siete piezas dentales, holotipo) y un premolar de Koro Toro, Bahr el Ghazal (Chad).',
    morfologiaYCapacidad:
      'Sínfisis mandibular vertical y premolares inferiores (P3) con tres raíces en lugar de dos, morfología distinta a la de Au. afarensis oriental; cráneo y postcráneo desconocidos.',
    datacionYAmbiente:
      'Datación cosmogénica 10Be/9Be (~3,58 Ma) y bioestratigrafía; praderas inundables y sabanas abiertas a 2.500 km al oeste del Rift; isótopos δ¹³C indican dieta muy rica en recursos C4 (gramíneas/ciperáceas).',
    culturaMaterial:
      'Sin registro lítico documentado.',
    debateCientifico:
      'Desmontó la hipótesis rígida de la «East Side Story» al probar homininos pliocenos en África Central; se debate si es una especie propia o una población occidental de Au. afarensis.',
  },
  prometheus: {
    holotipoYFosiles:
      'MLD 1 (occipital de Makapansgat, holotipo de Dart 1948) y StW 573 («Little Foot», esqueleto ~90 % completo del Miembro 2 de Sterkfontein, Sudáfrica).',
    morfologiaYCapacidad:
      'Capacidad craneal de StW 573 ~408 cm³; rostro más plano y dientes más grandes que en Au. africanus típico, extremidades inferiores más largas que las superiores (proporción próxima a bipedismo moderno) pero primer metatarsiano móvil.',
    datacionYAmbiente:
      'Datación cosmogénica isócrona 26Al/10Be (~3,67 Ma, Granger et al., 2015), muy debatida frente a dataciones U-Pb de espeleotemas (~2,2–2,8 Ma); cuevas kársticas en mosaico arbolado.',
    culturaMaterial:
      'Sin industria lítica asociada.',
    debateCientifico:
      'Doble debate abierto: la edad de StW 573 (3,67 Ma vs. ~2,6 Ma) y si la muestra de Sterkfontein representa dos especies simpátricas (Au. prometheus y Au. africanus) o variación intraspecífica.',
  },
  africanus: {
    holotipoYFosiles:
      'Taung 1 («Niño de Taung», holotipo, Dart 1925), Sts 5 («Mrs. Ples»), Sts 71 y esqueleto parcial Sts 14 de Sterkfontein (Miembro 4), Makapansgat y Gladysvale (Sudáfrica).',
    morfologiaYCapacidad:
      'Capacidad craneal 420–510 cm³ (media ~460 cm³); bóveda más globular y menor prognatismo que Au. afarensis, ausencia de cresta sagital, pelvis claramente bípeda con miembros superiores relativamente largos.',
    datacionYAmbiente:
      'Datación U-Pb de espeleotemas, ESR y paleomagnetismo (3,3–2,1 Ma; revisiones recientes cosmogénicas sugieren antigüedad >3,4 Ma en parte del Miembro 4); bosque abierto y praderas kársticas; dieta mixta C3/C4.',
    culturaMaterial:
      'Sin industria lítica confirmada; el modelo de Dart de «cultura osteodontoquerática» fue refutado por la tafonomía moderna (Brain, 1981: acumulación por carnívoros).',
    debateCientifico:
      'Su posición filogenética (ancestro de Homo, ancestro de Paranthropus robustus o rama colateral sudafricana) y la cronología exacta del Miembro 4 de Sterkfontein continúan bajo revisión.',
  },
  garhi: {
    holotipoYFosiles:
      'BOU-VP-12/130 (cráneo parcial con maxilar y dientes, holotipo) y esqueleto parcial no asociado directamente BOU-VP-12/1 de Bouri, Middle Awash (Etiopía).',
    morfologiaYCapacidad:
      'Capacidad craneal ~450 cm³; combinación sorprendente de premolares y molares enormemente grandes (megadoncia) con rasgos craneales gráciles y un fémur alargado respecto al húmero.',
    datacionYAmbiente:
      '40Ar/39Ar en la toba Maoleem Vitric (~2,5 Ma); llanuras lacustres abiertas de Bouri con fauna de sabana.',
    culturaMaterial:
      'Coincide en tiempo y formación con huesos de bóvidos y équidos con marcas de corte y percusión (2,5 Ma) y es contemporáneo a los conjuntos olduvayenses más antiguos de Gona (~2,6 Ma).',
    debateCientifico:
      'Candidato propuesto por Asfaw et al. (1999) como ancestro directo de Homo y posible autor de las primeras carnicerías líticas, aunque la asociación entre el cráneo y el postcráneo BOU-VP-12/1 no es definitiva.',
  },
  sediba: {
    holotipoYFosiles:
      'MH1 (cráneo y esqueleto parcial juvenil masculino, holotipo) y MH2 (esqueleto parcial femenino adulto) de la cueva de Malapa (Cuna de la Humanidad, Sudáfrica).',
    morfologiaYCapacidad:
      'Capacidad craneal ~420 cm³; mosaico singular de cerebro pequeño y calcáneo primitivo con mano de precisión (pulgar largo), pelvis remodelada, dientes pequeños y nariz proyectada propios de Homo.',
    datacionYAmbiente:
      'Datación U-Pb de calcita y paleomagnetismo muy precisa (1,977 Ma); cuevas en valles arbolados; fitolitos en cálculo dental e isótopos revelan dieta casi exclusivamente C3 (corteza, hojas, frutos).',
    culturaMaterial:
      'Sin industria lítica documentada en Malapa, pese a su anatomía manual apta para agarre de precisión.',
    debateCientifico:
      'Su edad (~1,98 Ma) es posterior a los fósiles más antiguos atribuidos a Homo (Ledi-Geraru, 2,8 Ma), lo que dificulta situarlo como ancestro directo de Homo salvo como linaje persistente emparentado.',
  },
  aethiopicus: {
    holotipoYFosiles:
      'KNM-WT 17000 («Cráneo Negro», Lomekwi, Kenia) y mandíbula holotipo Omo 18-1967-18 (formación Shungura, Etiopía).',
    morfologiaYCapacidad:
      'Capacidad craneal ~410 cm³; fuerte cresta sagital posterior, arcos cigomáticos muy ensanchados, prognatismo subnasal pronunciado y megadoncia postcanina con esmalte hipergrueso.',
    datacionYAmbiente:
      '40Ar/39Ar en la cuenca de Omo-Turkana (2,7–2,3 Ma); transición climática hacia sabanas más áridas del Pleistoceno basal; isótopos δ¹³C confirman un giro dietético significativo hacia recursos C4.',
    culturaMaterial:
      'Sin industria lítica directamente asociada.',
    debateCientifico:
      'Representa el eslabón basal del linaje de los parántropos de África Oriental (probable ancestro de P. boisei) y alimenta el debate sobre si Paranthropus es un género monofilético o resultado de convergencia masticatoria.',
  },
  boisei: {
    holotipoYFosiles:
      'OH 5 («Zinjanthropus» / «Nutcracker Man», Garganta de Olduvai, holotipo 1959), KNM-ER 406, KNM-ER 732, mandíbula de Peninj y restos recientes de Nyayanga (Kenia, ~2,9 Ma).',
    morfologiaYCapacidad:
      'Capacidad craneal 500–545 cm³; cara ancha en plato, cresta sagital robusta, incisivos y caninos diminutos frente a molares hasta cuatro veces mayores que los humanos modernos con esmalte hipergrueso.',
    datacionYAmbiente:
      '40Ar/39Ar en Olduvai, Koobi Fora y Konso (2,3–1,2 Ma; posible inicio ~2,9 Ma en Nyayanga); sabanas y humedales; isótopos δ¹³C (>75 % C4) y microdesgaste indican dieta basada en ciperáceas y gramíneas blandas/fibrosas, no solo nueces duras.',
    culturaMaterial:
      'El hallazgo de Nyayanga (Plummer et al., 2023) asocia dientes de Paranthropus con herramientas olduvayenses y despiece de hipopótamo (~2,9 Ma), reabriendo su papel como posible fabricante de útiles líticos.',
    debateCientifico:
      'La paradoja de «Liem» (morfología hiperrobusta frente a microdesgaste de dieta blanda C4) y su coexistencia de más de un millón de años con Homo habilis y H. erectus son ejes centrales de la paleoecología africana.',
  },
  robustus: {
    holotipoYFosiles:
      'TM 1517 (cráneo y mandíbula de Kromdraai, holotipo, Broom 1938), SK 48, SK 46 (Swartkrans), DNH 7 y DNH 155 (Drimolen, Sudáfrica).',
    morfologiaYCapacidad:
      'Capacidad craneal ~450–530 cm³; rostro robusto, cresta sagital en machos y molares hiperdesarrollados, aunque ligeramente menos extremos que en P. boisei; marcado dimorfismo sexual y microevolución temporal entre Drimolen y Swartkrans.',
    datacionYAmbiente:
      'Datación U-Pb, ESR y paleomagnetismo (2,0–1,2 Ma); praderas abiertas y valles kársticos sudafricanos; isótopos y microdesgaste indican dieta omnívora flexible (C3/C4, tubérculos, semillas, termitas).',
    culturaMaterial:
      'En Swartkrans aparecen útiles óseos con estrías de excavación de termiteros y líticos olduvayenses/achelenses en los mismos niveles que P. robustus y Homo temprano, sin asignación taxonómica exclusiva.',
    debateCientifico:
      'Análisis paleoproteómicos de esmalte de Swartkrans (Madupe et al., 2023, 2025) han recuperado proteínas de ~2 Ma determinando sexo biológico y diversidad poblacional, abriendo una nueva era biomolecular en África.',
  },
  habilis: {
    holotipoYFosiles:
      'OH 7 (mandíbula, parietales y huesos de la mano de Olduvai, holotipo, Leakey et al. 1964), OH 24 («Twiggy»), KNM-ER 1813 y esqueleto parcial OH 62.',
    morfologiaYCapacidad:
      'Capacidad craneal 510–680 cm³ (media ~610 cm³); bóveda más redondeada y dientes postcaninos algo menores que en Australopithecus, pero estatura pequeña (~1,0–1,3 m) y brazos largos conservados (OH 62).',
    datacionYAmbiente:
      '40Ar/39Ar en Olduvai y cuenca del Turkana (2,4–1,5 Ma; mandíbula LD 350-1 de Ledi-Geraru extiende el género Homo a 2,8 Ma); sabanas arboladas y márgenes lacustres; dieta omnívora con consumo oportunista de carne y tuétano.',
    culturaMaterial:
      'Clásicamente vinculado al Modo 1 (Olduvayense: cantos tallados y lascas cortantes), aunque hoy se reconoce que el Olduvayense precedió a H. habilis y pudo ser compartido por varios homininos.',
    debateCientifico:
      'Wood y Collard (1999) cuestionaron su inclusión en Homo por sus proporciones postcraneales primitivas; también se debate su delimitación frente a H. rudolfensis y su coexistencia con H. erectus en Koobi Fora.',
  },
  rudolfensis: {
    holotipoYFosiles:
      'KNM-ER 1470 (cráneo sin dientes de Koobi Fora, holotipo), mandíbulas KNM-ER 1802 y KNM-ER 60000, y maxilar KNM-ER 62000 (Spoor et al., 2012); mandíbula UR 501 (Uraha, Malaui).',
    morfologiaYCapacidad:
      'Capacidad craneal ~750–775 cm³ (mayor que H. habilis); cara larga, ancha y ortognata con arcada dental cuadrada en la región anterior y dientes postcaninos grandes.',
    datacionYAmbiente:
      '40Ar/39Ar en la formación Koobi Fora y correlaciones faunísticas de Malaui (2,4–1,8 Ma); riberas del paleolago Turkana y corredor del Rift meridional.',
    culturaMaterial:
      'Contemporáneo a la consolidación del Olduvayense; sin restos postcraneales asociados con seguridad.',
    debateCientifico:
      'El hallazgo de KNM-ER 62000 y 60000 reforzó su separación de H. habilis como linaje distinto; no obstante, algunos investigadores siguen agrupando ambos como variantes de un Homo temprano polimórfico.',
  },
  gautengensis: {
    holotipoYFosiles:
      'StW 53 (cráneo fragmentario de la brecha del Miembro 5 de Sterkfontein, Sudáfrica, holotipo propuesto por Curnoe en 2010) y restos asignados de Swartkrans y Gondolin.',
    morfologiaYCapacidad:
      'Capacidad craneal pequeña (~500–600 cm³) con dientes postcaninos relativamente grandes y cara estrecha; StW 53 presenta marcas de corte atribuidas a descarnado tafonómico o ritual debatido.',
    datacionYAmbiente:
      'Dataciones ESR/U-Pb y bioestratigrafía con amplio margen de incertidumbre (entre ~2,0 y 0,8 Ma según los niveles kársticos incluidos).',
    culturaMaterial:
      'Asociado estratigráficamente a niveles con industria olduvayense y achelense temprana en Sterkfontein.',
    debateCientifico:
      'Taxón ampliamente debatido y poco aceptado por consenso: muchos especialistas asignan StW 53 a Homo habilis o incluso a Australopithecus africanus tardío.',
  },
  ergaster: {
    holotipoYFosiles:
      'KNM-ER 992 (mandíbula de Ileret, holotipo), KNM-ER 3733 (cráneo femenino), KNM-ER 3883 y KNM-WT 15000 («Niño de Turkana», esqueleto casi completo de Nariokotome, Kenia).',
    morfologiaYCapacidad:
      'Capacidad craneal 800–900 cm³; proporciones corporales plenamente modernas (estatura adulta proyectada >1,70 m), piernas largas, pelvis estrecha y termorregulación eficiente para la marcha y carrera de resistencia en sabana.',
    datacionYAmbiente:
      '40Ar/39Ar en Turkana, Olduvai y Konso (1,9–1,4 Ma); expansión de sabanas abiertas del Pleistoceno inferior; dieta omnívora de alta densidad energética (carne, tuétano, órganos subterráneos).',
    culturaMaterial:
      'Asociado a la aparición del Modo 2 (Achelense temprano en Kokiselei ~1,76 Ma y Konso ~1,75 Ma: bifaces y hendedores simétricos), indicador de planificación espacial avanzada.',
    debateCientifico:
      'Clásico debate taxonómico: los divisores distinguen H. ergaster (africano) de H. erectus (asiático), mientras que los agrupadores lo tratan como H. erectus sensu lato.',
  },
  georgicus: {
    holotipoYFosiles:
      'Cráneos D2280, D2282, D2700, D3444 (individuo anciano edéntulo) y D4500 («Cráneo 5», casi completo con mandíbula D2600, holotipo) de Dmanisi (Georgia).',
    morfologiaYCapacidad:
      'Capacidad craneal sorprendentemente baja (546–775 cm³) y talla modesta (~1,45–1,65 m), con gran variabilidad facial en una misma población; el cráneo desdentado D3444 vivió años sin dientes, sugiriendo cuidados sociales.',
    datacionYAmbiente:
      '40Ar/39Ar del basalto de Mashavera y magnetostratigrafía (1,85–1,77 Ma); estepa arbolada templada del Cáucaso meridional en la primera gran salida confirmada de Homo fuera de África.',
    culturaMaterial:
      'Industria lítica de Modo 1 (Olduvayense / núcleos y lascas simples sobre basalto y cuarcita), probando que la salida inicial de África precedió al Achelense.',
    debateCientifico:
      'Lordkipanidze et al. (2013) argumentaron que la amplia variación interna de Dmanisi justifica subsumir H. habilis, H. rudolfensis y H. ergaster en un único linaje de H. erectus, tesis intensamente contestada.',
  },
  erectus: {
    holotipoYFosiles:
      'Trinil 2 (calota de Java, holotipo, Dubois 1891), Sangiran 17, Zhoukoudian, Daka (Etiopía), OH 9 (Olduvai) y KNM-WT 15000 (en sentido amplio).',
    morfologiaYCapacidad:
      'Capacidad craneal 750–1.250 cm³ (aumento temporal notable); bóveda larga y baja con quilla sagital, toro supraorbitario continuo y grueso, hueso craneal denso y esqueleto postcraneal plenamente moderno.',
    datacionYAmbiente:
      '40Ar/39Ar, U-Th y luminiscencia (1,9–0,11 Ma; últimos representantes en Ngandong, Java, ~117–108 ka); extraordinaria plasticidad ecológica desde sabanas africanas hasta bosques templados y tropicales de Asia.',
    culturaMaterial:
      'Achelense (Modo 2) en África y Eurasia occidental, industrias de lascas y cantos en Asia oriental, control temprano del fuego (Wonderwerk ~1 Ma, Gesher Benot Ya\'aqov ~0,79 Ma) y grabado geométrico en concha de Trinil (~0,5 Ma).',
    debateCientifico:
      'El taxón más longevo del género Homo; se debate su subdivisión geográfica (ergaster, erectus, pekinensis, soloensis) y si la persistencia en Java alcanzó el solapamiento con H. sapiens.',
  },
  erectus_erectus: {
    holotipoYFosiles:
      'Trinil 2 (calota y fémur de Dubois, 1891) y serie de Sangiran (Sangiran 2, 4, 17) y Mojokerto en Java (Indonesia).',
    morfologiaYCapacidad:
      'Capacidad craneal ~815–1.050 cm³; frente huidiza, toro supraorbitario rectilíneo, constricción postorbitaria marcada y grueso toro occipital angular.',
    datacionYAmbiente:
      '40Ar/39Ar y datación U-Pb de circones en las formaciones Sangiran y Bapang (~1,5–0,5 Ma, núcleo clásico ~1,0–0,5 Ma); ambientes fluviales y selvas abiertas de Sondalandia emergida.',
    culturaMaterial:
      'Escasas herramientas líticas en contexto primario; la concha de Pseudodon de Trinil (Joordens et al., 2015, ~540–430 ka) exhibe incisiones geométricas en zigzag hechas con diente de tiburón.',
    debateCientifico:
      'Se revisa la cronología exacta de la primera llegada a Java (1,5 Ma vs. 1,3 Ma) y la atribución exacta del fémur de Trinil.',
  },
  erectus_pekinensis: {
    holotipoYFosiles:
      'Serie de la Localidad 1 de Zhoukoudian (Pekín, China: ~40 individuos, cráneos originales perdidos en 1941 pero conservados en moldes precisos de Weidenreich y nuevos hallazgos posteriores).',
    morfologiaYCapacidad:
      'Capacidad craneal ~915–1.225 cm³ (media ~1.040 cm³); bóveda con quilla sagital, toro supraorbitario prominente separado por surco supratoral e incisivos en forma de pala frecuentes.',
    datacionYAmbiente:
      'Datación cosmogénica 26Al/10Be (Shen et al., 2009: ~0,78–0,40 Ma); clima templado frío con oscilaciones glaciares-interglaciares del norte de China.',
    culturaMaterial:
      'Industria de cuarzo sobre lascas pequeñas (talla bipolar) y evidencias debatidas pero crecientes de manejo reiterado de hogares y madera quemada.',
    debateCientifico:
      'Debate histórico sobre la continuidad regional en Asia oriental frente al modelo de reemplazo africano con introgresión limitada; también se ha revisado cuánto de la acumulación ósea se debió a hienas.',
  },
  erectus_soloensis: {
    holotipoYFosiles:
      'Serie de 12 calotas craneales y dos tibias de la terraza fluvial de Ngandong (río Solo, Java, excavadas entre 1931 y 1933) junto a Sambungmacan.',
    morfologiaYCapacidad:
      'Capacidad craneal elevada dentro de H. erectus (~1.013–1.251 cm³), conservando paredes craneales muy gruesas, toro supraorbitario recto y toro occipital masivo.',
    datacionYAmbiente:
      'Datación multiparamétrica U-Th, ESR y luminiscencia de la terraza de Ngandong (Rizal et al., 2020: 117–108 ka); bosques abiertos tropicales del último interglaciar.',
    culturaMaterial:
      'Registro lítico escaso en la terraza fluvial secundaria; evidencia del último refugio conocido de H. erectus.',
    debateCientifico:
      'Su datación definitiva a ~117–108 ka descartó la coexistencia tardía en Java (~30–50 ka) con H. sapiens, aunque confirma la prolongada supervivencia del linaje erectus en el Sudeste Asiático.',
  },
  antecessor: {
    holotipoYFosiles:
      'ATD6-5 (mandíbula, holotipo) y ATD6-69 («Chico de la Gran Dolina», rostro juvenil), junto a >160 restos del nivel TD6 de Gran Dolina (Sierra de Atapuerca, Burgos, España).',
    morfologiaYCapacidad:
      'Capacidad craneal >1.000 cm³; rostro medio notablemente moderno (fosa canina marcada y pómulo excavado, distinto al de los neandertales), combinado con premolares y mandíbula de rasgos arcaicos.',
    datacionYAmbiente:
      'Paleomagnetismo (polaridad inversa Matuyama, >0,78 Ma), ESR y luminiscencia (~0,85–0,80 Ma, con presencia humana en Sima del Elefante hasta ~1,2–1,4 Ma); bosques mediterráneos templados.',
    culturaMaterial:
      'Industria lítica de Modo 1 (lascas y cantos sobre sílex y cuarcita) y la evidencia más antigua documentada de canibalismo gastronómico/intergrupal humano en Europa (Saladié et al., 2012).',
    debateCientifico:
      'La paleoproteómica de esmalte de TD6 (Welker et al., 2020, Nature) situó a H. antecessor como linaje hermano basal del clado que agrupa a H. sapiens, neandertales y denisovanos.',
  },
  heidelbergensis: {
    holotipoYFosiles:
      'Mandíbula de Mauer (Alemania, holotipo 1907, ~609 ka), cráneos de Petralona, Arago (Tautavel), Steinheim y —en sentido amplio— Bodo, Kabwe y Sima de los Huesos (esta última reasignada hoy al linaje neandertal temprano).',
    morfologiaYCapacidad:
      'Capacidad craneal ~1.100–1.400 cm³; gran robustez corporal, toro supraorbitario en doble arco marcado y cara ancha y prognata sin mentón.',
    datacionYAmbiente:
      'ESR, U-Th y 40Ar/39Ar del Pleistoceno medio (0,7–0,2 Ma); gran amplitud ecológica desde sabanas africanas hasta ambientes templados y fríos de Europa.',
    culturaMaterial:
      'Achelense avanzado (Modo 2: bifaces refinados), dominio sistemático del fuego, lanzas de madera especializadas (Schöningen, ~300 ka) y caza cooperativa de megafauna.',
    debateCientifico:
      'Es el epicentro del llamado «lío en el medio» (muddle in the middle): el ADN nuclear de Sima de los Huesos (~430 ka) la vinculó ya al clado neandertal, llevando a varios autores a restringir o redefinir el taxón (p. ej., H. bodoensis).',
  },
  rhodesiensis: {
    holotipoYFosiles:
      'Kabwe 1 («Hombre de Broken Hill», Zambia, holotipo, Woodward 1921), junto a Bodo (Etiopía), Saldanha/Elandsfontein (Sudáfrica) y Ndutu (Tanzania).',
    morfologiaYCapacidad:
      'Capacidad craneal ~1.230–1.300 cm³; toro supraorbitario masivo, frente baja y cara robusta; el cráneo de Kabwe presenta caries dentales severas y abscesos alveolares.',
    datacionYAmbiente:
      'Datación directa U-Th y ESR en el cráneo de Kabwe (Grün et al., 2020, Nature: 299 ± 25 ka), sorprendentemente tardía; sabanas boscosas de África Centro-Austral.',
    culturaMaterial:
      'Asociado regionalmente al Achelense tardío y transición hacia industrias de núcleos preparados (MSA temprana).',
    debateCientifico:
      'La edad de ~299 ka de Kabwe prueba que homininos arcaicos de rostro robusto coexistieron en África al mismo tiempo que los primeros H. sapiens de Jebel Irhoud; su nombre colonial motivó propuestas de sustitución (H. bodoensis).',
  },
  bodoensis: {
    holotipoYFosiles:
      'Bodo 1 (cráneo parcial de Bodo D\'ar, Middle Awash, Etiopía, holotipo propuesto por Roksandic et al. en 2021), agrupando Kabwe, Ndutu, Saldanha y Ceprano.',
    morfologiaYCapacidad:
      'Capacidad craneal ~1.250 cm³; toro supraorbitario masivo segmentado en tres partes, abertura nasal muy ancha y huesos craneales gruesos; Bodo 1 exhibe marcas de corte por descarnado en el rostro.',
    datacionYAmbiente:
      '40Ar/39Ar en Bodo (~600 ka; rango propuesto para la especie 774–129 ka, Pleistoceno medio); llanuras fluviales de Afar y sabanas africanas.',
    culturaMaterial:
      'Asociado a conjuntos achelenses con bifaces y hendedores en Bodo.',
    debateCientifico:
      'Propuesta taxonómica muy debatida (Sarmiento & Pickford, 2022; Stringer, 2022): críticos objetan que incumple las normas de prioridad nomenclatural del ICZN y simplifica en exceso la diversidad del Pleistoceno medio.',
  },
  cepranensis: {
    holotipoYFosiles:
      'Calota craneal de Ceprano (Lacio, Italia, descubierta en 1994, holotipo de Mallegni et al. 2003).',
    morfologiaYCapacidad:
      'Capacidad craneal ~1.050–1.185 cm³; bóveda ancha y baja con toro supraorbitario macizo y continuo, sin los rasgos derivados neandertales presentes en poblaciones europeas contemporáneas.',
    datacionYAmbiente:
      'Datación 40Ar/39Ar revisada y correlación estratigráfica (450–350 ka, mucho más joven que la estimación inicial de ~800–900 ka); entorno lacustre y boscoso del Pleistoceno medio italiano.',
    culturaMaterial:
      'Niveles sin bifaces achelenses directos en el estrato exacto del cráneo, aunque rodeado de industrias de lascas del Pleistoceno medio.',
    debateCientifico:
      'Su redatación a ~430–385 ka lo hace contemporáneo de Sima de los Huesos, demostrando que linajes arcaicos y pre-neandertales coexistieron en Europa durante el Pleistoceno medio.',
  },
  naledi: {
    holotipoYFosiles:
      'DH1 (cráneo y mandíbula, holotipo), DH2–DH5 y más de 1.500 elementos óseos (~15 individuos) de la cámara Dinaledi, más el cráneo LES1 («Neo») de la cámara Lesedi (Rising Star, Sudáfrica).',
    morfologiaYCapacidad:
      'Capacidad craneal diminuta (~465–610 cm³) pese a su juventud geológica; piernas largas y pie humano moderno, hombros y falanges curvadas para escalada, y dentición pequeña propia de Homo.',
    datacionYAmbiente:
      'Datación directa ESR/U-Th en dientes y U-Th en costras de flujo calcítico (Dirks et al., 2017: 335–236 ka); sistema kárstico profundo en la Cuna de la Humanidad.',
    culturaMaterial:
      'Sin herramientas líticas inequívocamente asociadas a los esqueletos en Dinaledi; coetáneo del origen de la MSA africana.',
    debateCientifico:
      'Fuerte polémica científica reciente (2023–2025) sobre las hipótesis de enterramiento deliberado, uso del fuego y grabados parietales en Rising Star, que la revisión por pares considera aún insuficientemente demostradas por la tafonomía y sedimentología.',
  },
  neanderthalensis: {
    holotipoYFosiles:
      'Feldhofer 1 (valle de Neander, Alemania, holotipo 1856), La Chapelle-aux-Saints, Shanidar (Irak), Kebara (Israel), El Sidrón (España), Vindija (Croacia) y Chagyrskaya (Siberia).',
    morfologiaYCapacidad:
      'Capacidad craneal 1.200–1.750 cm³ (media ~1.450 cm³, superior a la actual); cráneo alargado con moño occipital, espacio retromolar, rostro medio proyectado, tórax en barril y gran robustez biomecánica adaptada a climas fríos y esfuerzo físico intenso.',
    datacionYAmbiente:
      'Radiocarbono calibrado (AMS), OSL, U-Th y genómica completa (divergencia ~550–700 ka; registro clásico ~430–40 ka); estepas frías, bosques templados y zonas mediterráneas de Eurasia.',
    culturaMaterial:
      'Musteriense (Modo 3 / técnica Levallois), fabricación de adhesivo de brea de abedul, control del fuego, enterramientos intencionales, ornamentos con garras/plumas, uso de pigmentos y cuidados a individuos discapacitados (Shanidar 1).',
    debateCientifico:
      'La paleogenómica (Pääbo et al., 2010, Nobel 2022) demostró hibridación fértil con H. sapiens (~1–2 % del genoma en poblaciones no africanas y flujo inverso en africanas); se debaten las causas demográficas y climáticas de su asimilación/extinción hacia ~40 ka.',
  },
  denisovanos: {
    holotipoYFosiles:
      'Denisova 3 (falange manual con genoma de alta cobertura, Altái, Siberia), molares Denisova 4 y 8, mandíbula de Xiahe (meseta tibetana, ~160 ka), molar de Tam Ngu Hao 2 (Laos) y cráneo de Harbin (en discusión).',
    morfologiaYCapacidad:
      'Morfología conocida de forma fragmentaria pero en rápida expansión gracias a paleoproteómica: mandíbulas muy robustas sin mentón, molares enormes con raíces complejas y cuerpo masivo.',
    datacionYAmbiente:
      'U-Th, OSL, radiocarbono y paleoproteómica de colágeno/esmalte (~200–50 ka); gran amplitud geográfica desde Siberia y el Tíbet (>3.200 m de altitud, variante adaptativa EPAS1) hasta el Sudeste Asiático tropical.',
    culturaMaterial:
      'Conjuntos líticos del Paleolítico Medio y Superior Inicial en la cueva de Denisova, junto a ornamentos de hueso y piedra (asignación taxonómica debatida por alternancia con neandertales y sapiens).',
    debateCientifico:
      'Aportaron hasta un 3–5 % de ascendencia a poblaciones de Melanesia, Papúa y Australia aborigen; la relación exacta entre el clado genómico denisovano y fósiles chinos como H. longi o H. juluensis es uno de los debates más dinámicos actuales.',
  },
  floresiensis: {
    holotipoYFosiles:
      'LB1 (esqueleto parcial femenino casi completo de la cueva de Liang Bua, isla de Flores, Indonesia, holotipo, Brown et al. 2004) y restos de ~9–12 individuos, más la serie ancestral de Mata Menge (~700 ka).',
    morfologiaYCapacidad:
      'Estatura ~1,06 m y capacidad craneal ~380–426 cm³; muñeca de morfología primitiva y pies proporcionalmente largos respecto al fémur, descartando las hipótesis patológicas iniciales (microcefalia o síndrome de Down).',
    datacionYAmbiente:
      'U-Th, 40Ar/39Ar y luminiscencia revisadas (Sutikna et al., 2016, Nature: esqueletos 100–60 ka; artefactos hasta ~50 ka); ecosistema insular aislado con Stegodon enano y dragones de Komodo.',
    culturaMaterial:
      'Industria lítica de lascas pequeñas y núcleos simples asociada a carnicería de Stegodon y uso de fuego en Liang Bua.',
    debateCientifico:
      'Se discute si desciende de un enanismo insular extremo de H. erectus asiático (apoyado por el húmero diminuto de Mata Menge, ~700 ka, Kaifu et al. 2024) o de una dispersión aún más temprana de un hominino tipo H. habilis.',
  },
  luzonensis: {
    holotipoYFosiles:
      'CCH6 (cinco dientes maxilares, holotipo), tercer metatarsiano CCH1 y falanges manuales y podales de la cueva de Callao (isla de Luzón, Filipinas, Détroit et al. 2019).',
    morfologiaYCapacidad:
      'Mosaico insólito de premolares con múltiples raíces y molares diminutos junto a falanges manuales y podales curvadas (rasgo arcaico o reversión adaptativa a la escalada insular); capacidad craneal desconocida.',
    datacionYAmbiente:
      'Datación directa U-Th en hueso/diente (edad mínima 67–50 ka); isla oceánica de Luzón separada por aguas profundas durante todo el Pleistoceno.',
    culturaMaterial:
      'No hay industria lítica directamente en el nivel de los huesos de Callao, pero el yacimiento de Kalinga en la misma isla muestra carnicería de rinoceronte con útiles líticos a ~709 ka.',
    debateCientifico:
      'Confirma una evolución insular independiente paralela a H. floresiensis en el Sudeste Asiático; su origen filogenético (desde H. erectus o un linaje basal) requiere hallazgos craneales.',
  },
  longi: {
    holotipoYFosiles:
      'HBSM2018-000018 («Cráneo de Harbin» o «Hombre Dragón», río Songhua, Heilongjiang, China, descrito por Ji et al. 2021).',
    morfologiaYCapacidad:
      'Capacidad craneal enorme (~1.420 cm³); bóveda larga y baja con toro supraorbitario muy grueso, órbitas cuadrangulares, cara ancha pero notablemente plana bajo la nariz y segundo molar superior muy grande.',
    datacionYAmbiente:
      'Datación U-Th mínima y análisis geoquímico de sedimentos adheridos (edad mínima 146 ka; ventana 309–146 ka); llanura fría del noreste de China.',
    culturaMaterial:
      'Sin contexto arqueológico primario debido a su ocultamiento histórico en un pozo desde 1933 hasta 2018.',
    debateCientifico:
      'Sus descriptores lo propusieron como taxón hermano de H. sapiens; análisis recientes (incluidos estudios paleoproteómicos y morfométricos de 2024–2025) apuntan con fuerza a que Harbin podría representar el primer cráneo completo conocido del linaje denisovano.',
  },
  daliensis: {
    holotipoYFosiles:
      'Cráneo casi completo de Dali (condado de Dali, provincia de Shaanxi, China, hallado en 1978).',
    morfologiaYCapacidad:
      'Capacidad craneal ~1.120 cm³; combinación de rasgos de H. erectus asiático (quilla sagital, toro supraorbitario grueso) con bóveda más alta y cara relativamente plana.',
    datacionYAmbiente:
      'Datación U-Th, ESR y luminiscencia revisada (~300–250 ka, Pleistoceno medio tardío); terraza fluvial del río Luo en el centro-norte de China.',
    culturaMaterial:
      'Asociado a herramientas líticas pequeñas sobre cuarcita y sílex (raederas y puntas).',
    debateCientifico:
      'A menudo agrupado con Jinniushan y Harbin dentro de H. longi o del complejo denisovano; ilustra la complejidad taxonómica de los homininos del Pleistoceno medio en Asia Oriental.',
  },
  juluensis: {
    holotipoYFosiles:
      'Serie de Xujiayao (cráneos fragmentarios y dientes gigantes, Shanxi/Hebei) y Xuchang (Lingjing, Henan, China), formalizados como H. juluensis por Bae y Wu (2024).',
    morfologiaYCapacidad:
      'Capacidad craneal extraordinariamente grande (Xuchang 1: ~1.800 cm³; Xujiayao: ~1.700 cm³) con bóveda muy ancha y baja, paredes gruesas y dentición postcanina de tamaño excepcional.',
    datacionYAmbiente:
      'OSL y U-Th (~220–100 ka, transición Pleistoceno medio–superior); estepas y cuencas fluviales del norte de China.',
    culturaMaterial:
      'Industria de lascas pequeñas, bolas líticas de caza (Xujiayao) y útiles óseos retocados.',
    debateCientifico:
      'Propuesta taxonómica muy reciente (2024) que sugiere incluir también a los denisovanos dentro de H. juluensis; gran parte de la comunidad espera validación paleogenómica y consenso nomenclatural.',
  },
  penghu: {
    holotipoYFosiles:
      'Penghu 1 (hemimandíbula derecha recuperada por arrastre pesquero en el canal de Penghu, entre Taiwán y China continental, Chang et al. 2015).',
    morfologiaYCapacidad:
      'Mandíbula extraordinariamente gruesa y baja sin mentón, con molares muy grandes (M2 con tres raíces, rasgo frecuente en poblaciones asiáticas modernas y denisovanas).',
    datacionYAmbiente:
      'Datación química/bioestratigráfica de fauna sumergida del canal de Penghu (ventana amplia ~190–10 ka, probablemente Pleistoceno medio final o superior durante bajadas del nivel del mar).',
    culturaMaterial:
      'Sin contexto arqueológico primario al proceder del lecho marino.',
    debateCientifico:
      'Análisis paleoproteómicos de 2025 (Tsutaya et al., Science) identificaron a Penghu 1 como un individuo masculino perteneciente al linaje denisovano, extendiendo su distribución confirmada hasta la costa subtropical de Asia Oriental.',
  },
  helmei: {
    holotipoYFosiles:
      'Florisbad 1 (cráneo parcial con frontal, cara derecha y tercer molar superior, Estado Libre, Sudáfrica, Dreyer 1935).',
    morfologiaYCapacidad:
      'Capacidad craneal ~1.280–1.400 cm³; combinación mosaico de cara ancha y relativamente moderna (fosa canina incipiente) con toro supraorbitario marcado y bóveda menos globular que H. sapiens reciente.',
    datacionYAmbiente:
      'Datación directa ESR en el diente (Grün et al., 1996: 259 ± 35 ka); manantial termal y praderas semiáridas del interior sudafricano.',
    culturaMaterial:
      'Asociado a conjuntos tempranos de la Edad de Piedra Media africana (MSA: puntas triangulares y lascas de núcleo preparado).',
    debateCientifico:
      'Mientras algunos autores mantienen H. helmei para los homininos africanos de transición del Pleistoceno medio tardío, la corriente mayoritaria (Hublin et al., 2017; Scerri et al., 2018) lo integra junto a Jebel Irhoud en los primeros H. sapiens arcaicos.',
  },
  jebel_irhoud: {
    holotipoYFosiles:
      'Irhoud 1 y 2 (cráneos hallados en 1961–1962), mandíbula Irhoud 3 y nuevos restos Irhoud 10 y 11 (al menos 5 individuos excavados por Hublin y Ben-Ncer en Marruecos).',
    morfologiaYCapacidad:
      'Capacidad craneal ~1.300–1.400 cm³; rostro pequeño, plano y retraído bajo la frente indistinguible de H. sapiens moderno, combinado con neurocráneo alargado y cerebelo aún no globularizado.',
    datacionYAmbiente:
      'Termoluminiscencia (TL) en sílex quemados (~315 ± 34 ka) y ESR recalculada en el diente de Irhoud 3 (~286 ± 32 ka, Richter et al. 2017, Nature); estepa abierta magrebí durante un episodio de «Sáhara Verde».',
    culturaMaterial:
      'Industria MSA temprana con talla Levallois sobre sílex local y alóctono, puntas triangulares, uso controlado del fuego y caza especializada de gacelas.',
    debateCientifico:
      'Desplazó el origen de H. sapiens en ~100.000 años hacia atrás y rompió el monopolio de África Oriental, consolidando el modelo multirregional panafricano (Scerri et al., 2018).',
  },
  omo_i: {
    holotipoYFosiles:
      'Omo I (esqueleto parcial con cráneo reconstruido, mandíbula y postcráneo) frente a Omo II (calota más robusta) del Miembro I de la formación Kibish, bajo valle del Omo (Etiopía).',
    morfologiaYCapacidad:
      'Capacidad craneal ~1.400 cm³; bóveda ya globular y alta, frente vertical, mentón óseo presente y rasgos craneales inequívocamente modernos (H. sapiens anatómicamente moderno más antiguo fechado con seguridad).',
    datacionYAmbiente:
      'Datación 40Ar/39Ar y huella geoquímica de la toba KHS correlacionada con la gran erupción del volcán Shala (Vidal et al., 2022, Nature: edad mínima 233 ± 22 ka); llanura aluvial del Omo.',
    culturaMaterial:
      'Asociado a conjuntos líticos del Paleolítico Medio Africano (MSA) con núcleos preparados y lascas de obsidiana y sílex.',
    debateCientifico:
      'La coexistencia morfológica entre Omo I (moderno) y Omo II (más arcaico) en niveles próximos de Kibish ilustra la diversidad anatómica simultánea de las poblaciones africanas del Pleistoceno medio final.',
  },
  idaltu: {
    holotipoYFosiles:
      'BOU-VP-16/1 (cráneo adulto masculino casi completo, holotipo), BOU-VP-16/2 y cráneo infantil BOU-VP-16/5 de Herto Bouri, Middle Awash (Etiopía, White et al. 2003).',
    morfologiaYCapacidad:
      'Capacidad craneal ~1.450 cm³; bóveda globular y alta plenamente moderna con rostro ligeramente más grande y robusto que la media actual; los tres cráneos muestran marcas de descarnado y pulido interpretadas como práctica mortuoria.',
    datacionYAmbiente:
      '40Ar/39Ar en capas volcánicas que acotan con precisión el nivel de Herto entre 160 y 154 ka; orillas lacustres y sabanas con caza de hipopótamos y búfalos.',
    culturaMaterial:
      'Industria de transición Achelense final–MSA (combinación de bifaces tardíos con láminas y puntas Levallois de obsidiana).',
    debateCientifico:
      'Se debate si merece rango subespecífico formal (H. sapiens idaltu) o representa una población más dentro de la variabilidad normal de H. sapiens del Pleistoceno medio tardío.',
  },
  sapiens: {
    holotipoYFosiles:
      'Serie fundacional panafricana (Jebel Irhoud ~315 ka, Florisbad ~260 ka, Omo I ≥233 ka, Herto ~160 ka, Klasies River, Blombos) y dispersiones eurasiáticas (Skhul/Qafzeh ~120–90 ka, Apidima, Bacho Kiro).',
    morfologiaYCapacidad:
      'Capacidad craneal media ~1.350–1.450 cm³; neurocráneo globular (expansión parietal y cerebelosa), rostro retraído bajo la frente, arcada supraorbitaria grácil, mentón óseo prominente y esqueleto ligero.',
    datacionYAmbiente:
      'Convergencia de 40Ar/39Ar, TL, OSL, radiocarbono y genómica de poblaciones (~300 ka – presente); ocupación de todos los biomas del planeta desde selvas tropicales hasta el Ártico y Oceanía remota.',
    culturaMaterial:
      'Edad de Piedra Media (MSA) y Superior: herramientas compuestas enmangadas, talla de precisión, pigmentos de ocre (Blombos ~100–73 ka), cuentas de concha, arte figurativo, navegación y lenguaje simbólico recursivo.',
    debateCientifico:
      'La genómica actual (Ragsdale et al., 2023, Nature) modela nuestro origen como un «tallo débilmente estructurado» de poblaciones africanas interconectadas durante cientos de miles de años, con hibridación posterior fuera de África con neandertales y denisovanos.',
  },
};

export function getTaxonScientificProfile(taxonId: string): TaxonScientificProfile | null {
  return TAXON_SCIENTIFIC_PROFILES[taxonId] ?? null;
}

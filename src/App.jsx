import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { Brain, Search, X } from 'lucide-react';

const codexData = {
  name: "Códice de Sesgos Cognitivos",
  children: [
    {
      name: "Demasiada Información",
      color: "#4F81BD", 
      children: [
        {
          name: "Notamos cosas ya preparadas en la memoria o repetidas a menudo",
          children: [
            { name: "Heurística de disponibilidad" },
            { name: "Sesgo de atención" },
            { name: "Efecto de mera exposición" },
            { name: "Efecto de contexto" },
            { name: "Olvido dependiente de señales" },
            { name: "Fenómeno Baader-Meinhof" },
            { name: "Brecha de empatía" }
          ]
        },
        {
          name: "Las cosas extrañas, graciosas o impactantes destacan más",
          children: [
            { name: "Efecto de bizarría" },
            { name: "Efecto de humor" },
            { name: "Efecto Von Restorff" },
            { name: "Sesgo de distinción" },
            { name: "Efecto de superioridad de imagen" },
            { name: "Sesgo de negatividad" }
          ]
        },
        {
          name: "Notamos cuando algo ha cambiado",
          children: [
            { name: "Anclaje" },
            { name: "Sesgo de conservadurismo" },
            { name: "Efecto de contraste" },
            { name: "Efecto de encuadre (Framing)" },
            { name: "Ilusión monetaria" },
            { name: "Ley de Weber-Fechner" }
          ]
        },
        {
          name: "Nos atraen los detalles que confirman nuestras creencias",
          children: [
            { name: "Sesgo de confirmación" },
            { name: "Racionalización post-compra" },
            { name: "Sesgo de elección de apoyo" },
            { name: "Percepción selectiva" },
            { name: "Efecto del observador expectante" },
            { name: "Efecto avestruz" },
            { name: "Validación subjetiva" }
          ]
        },
        {
          name: "Notamos defectos en otros más que en nosotros",
          children: [
            { name: "Punto ciego de prejuicios" },
            { name: "Cinismo ingenuo" },
            { name: "Realismo ingenuo" }
          ]
        }
      ]
    },
    {
      name: "No Hay Suficiente Sentido",
      color: "#9BBB59", 
      children: [
        {
          name: "Encontramos historias en datos dispersos",
          children: [
            { name: "Confabulación" },
            { name: "Ilusión de agrupación" },
            { name: "Insensibilidad al tamaño de la muestra" },
            { name: "Falacia anecdótica" },
            { name: "Ilusión de validez" },
            { name: "Falacia del jugador" },
            { name: "Pareidolia" }
          ]
        },
        {
          name: "Rellenamos con estereotipos y generalidades",
          children: [
            { name: "Error de atribución grupal" },
            { name: "Estereotipos" },
            { name: "Esencialismo" },
            { name: "Efecto de halo" },
            { name: "Efecto de credencial moral" },
            { name: "Falacia del mundo justo" },
            { name: "Argumento ad hominem" }
          ]
        },
        {
          name: "Imaginamos que lo familiar es mejor",
          children: [
            { name: "Efecto de homogeneidad del exogrupo" },
            { name: "Sesgo de endogrupo" },
            { name: "Efecto 'No inventado aquí'" },
            { name: "Efecto reactivo de devaluación" },
            { name: "Efecto de la carretera bien transitada" }
          ]
        },
        {
          name: "Simplificamos probabilidades y números",
          children: [
            { name: "Contabilidad mental" },
            { name: "Sesgo de normalidad" },
            { name: "Falacia de la conjunción" },
            { name: "Ley de Murphy" },
            { name: "Efecto de subaditividad" },
            { name: "Sesgo de supervivencia" }
          ]
        },
        {
          name: "Creemos saber lo que otros piensan",
          children: [
            { name: "Ilusión de transparencia" },
            { name: "Maldición del conocimiento" },
            { name: "Efecto Spotlight" },
            { name: "Ilusión de agencia externa" },
            { name: "Ilusión de percepción asimétrica" }
          ]
        },
        {
          name: "Proyectamos nuestra mentalidad al pasado y futuro",
          children: [
            { name: "Sesgo de consistencia" },
            { name: "Sesgo de retrospectiva" },
            { name: "Efecto telescopio" },
            { name: "Retrospección color de rosa" },
            { name: "Sesgo de resultado" },
            { name: "Sesgo de impacto" },
            { name: "Sesgo de proyección" }
          ]
        }
      ]
    },
    {
      name: "Necesidad de Actuar Rápido",
      color: "#C0504D", 
      children: [
        {
          name: "Debemos confiar en que podemos impactar",
          children: [
            { name: "Efecto de exceso de confianza" },
            { name: "Sesgo egocéntrico" },
            { name: "Sesgo de optimismo" },
            { name: "Efecto Dunning-Kruger" },
            { name: "Efecto Barnum (Forer)" },
            { name: "Ilusión de control" },
            { name: "Sesgo de auto-servicio" },
            { name: "Error fundamental de atribución" }
          ]
        },
        {
          name: "Favorecemos lo inmediato y cercano",
          children: [
            { name: "Descuento hiperbólico" },
            { name: "Apelación a la novedad" },
            { name: "Efecto de víctima identificable" }
          ]
        },
        {
          name: "Tendemos a completar cosas en las que invertimos tiempo",
          children: [
            { name: "Falacia del costo hundido" },
            { name: "Escalada irracional del compromiso" },
            { name: "Aversión a la pérdida" },
            { name: "Efecto IKEA" },
            { name: "Sesgo de unidad" },
            { name: "Efecto de disposición" }
          ]
        },
        {
          name: "Buscamos evitar decisiones irreversibles y proteger el estatus",
          children: [
            { name: "Sesgo del statu quo" },
            { name: "Comparación social" },
            { name: "Efecto señuelo" },
            { name: "Reactancia psicológica" },
            { name: "Psicología inversa" },
            { name: "Justificación del sistema" }
          ]
        },
        {
          name: "Favorecemos opciones simples sobre complejas",
          children: [
            { name: "Sesgo de ambigüedad" },
            { name: "Sesgo de información" },
            { name: "Sesgo de creencia" },
            { name: "Rima como razón" },
            { name: "Ley de la trivialidad" },
            { name: "Efecto de conjunción" },
            { name: "Navaja de Ockham" },
            { name: "Efecto de menos es mejor" }
          ]
        }
      ]
    },
    {
      name: "Qué Deberíamos Recordar",
      color: "#8064A2", 
      children: [
        {
          name: "Editamos recuerdos después del hecho",
          children: [
            { name: "Atribución errónea de memoria" },
            { name: "Confusión de fuente" },
            { name: "Criptomnesia" },
            { name: "Falsos recuerdos" },
            { name: "Sugestionabilidad" },
            { name: "Efecto de espaciado" }
          ]
        },
        {
          name: "Descartamos detalles para formar generalidades",
          children: [
            { name: "Estereotipos implícitos" },
            { name: "Prejuicio" },
            { name: "Sesgo de negatividad (Memoria)" },
            { name: "Efecto de desvanecimiento del afecto" }
          ]
        },
        {
          name: "Reducimos eventos a sus elementos clave",
          children: [
            { name: "Regla del pico-final" },
            { name: "Nivelación y afilado" },
            { name: "Efecto de desinformación" },
            { name: "Recuerdo inducido por la duración" },
            { name: "Efecto de modalidad" },
            { name: "Efecto de primacía" },
            { name: "Efecto de recencia" },
            { name: "Efecto de posición serial" }
          ]
        },
        {
          name: "Almacenamos recuerdos según cómo se experimentaron",
          children: [
            { name: "Niveles de procesamiento" },
            { name: "Efecto de prueba" },
            { name: "Distracción" },
            { name: "Fenómeno 'Punta de la lengua'" }
          ]
        }
      ]
    }
  ]
};

// ==========================================
// BASE DE DATOS MASIVA DE SESGOS (REAL Y CONTRASTADA PARA CRO)
// ==========================================
const extendedBiasData = {
  // --- DEMASIADA INFORMACIÓN ---
  "Heurística de disponibilidad": {
    author: "Tversky & Kahneman (1973)",
    description: "Tomamos decisiones basándonos en señales e imágenes que son rápidas y fáciles de recordar, en lugar de en todos los datos.",
    explanation: "Tendemos a recordar cosas más fácilmente cuando nos impactan emocionalmente, cuando son un estereotipo o cuando quedan grabadas en el subconsciente. Esa información es la primera que llega a nuestra mente en la toma de decisiones y la que más nos influye.",
    examples: [
      "Asocia características a recuerdos: Si te diriges a padres y tu producto es juvenil, apela a su memoria con estética de los 90 para generar emociones positivas inmediatas.",
      "Compara con estereotipos: Explica tu producto comparándolo con un estereotipo conocido (ej. 'El Netflix de los libros') para que la explicación se procese rápido.",
      "Pop-ups de Social Proof: Muestra notificaciones en vivo de 'Juan acaba de comprar esto'. Al ser la información más reciente y disponible, sesgará su percepción de popularidad."
    ],
    whereToUse: "Páginas de precios, landings, homepages, emailings, páginas de producto."
  },
  "Anclaje": {
    author: "Daniel Kahneman (2011)",
    description: "Tendemos a depender de la primera información que vemos para tomar decisiones (el 'ancla').",
    explanation: "Cuando no tenemos información, es escasa o compleja, nuestra mente se anclará a la información que le presentemos primero. Si vemos primero un producto por 970 € y luego otro por 124 €, el primero influirá en nuestra decisión porque percibiremos el segundo más barato de lo que es en realidad.",
    examples: [
      "Orden descendente: Si hay diferentes precios por un mismo servicio, coloca siempre en primer lugar (izquierda o arriba) el que tenga el precio más alto.",
      "Contraste de simplicidad: Si tienes un producto diferencial, compara primero la complejidad de la competencia para 'anclar' el dolor, y luego la sencillez de tu propuesta.",
      "Precios tachados: Si ofreces descuentos, coloca primero el precio anterior y más caro tachado y, a continuación, el precio nuevo más barato."
    ],
    whereToUse: "Páginas de precios, landings, homepages, emailings, carritos de compra, procesos."
  },
  "Efecto de encuadre (Framing)": {
    author: "Amos Tversky & Daniel Kahneman (1979)",
    description: "Nuestras decisiones están influenciadas fuertemente por la forma en que se nos presenta la información.",
    explanation: "Podemos llegar a tomar una decisión favorable sin valorar la información en sí, solo porque la forma en la que se presenta resulta atractiva. Tendemos a evitar pérdidas, así que siempre elegiremos productos que destaquen qué ganamos.",
    examples: [
      "Enfoque positivo: Si hay un porcentaje de éxito, muestra el que sea más favorable (ej. '99% libre de grasa' en vez de '1% de grasa').",
      "Contextualización visual: Contextualiza el uso de un producto en un entorno aspiracional o de lujo para enmarcarlo en una situación atractiva.",
      "Micro-ganancias: En lugar de decir 'Te costará 30€ al mes', encuádralo como 'Por menos de 1€ al día'."
    ],
    whereToUse: "Landings, anuncios, páginas de producto, emailings, páginas de categoría."
  },
  "Sesgo de confirmación": {
    author: "Peter Wason (1960)",
    description: "Tendemos a fijarnos más y dar mayor credibilidad a aquello que corrobora lo que ya creemos.",
    explanation: "Nos afecta al buscar e interpretar información. Sería mejor buscar información que contradiga nuestras creencias para comprobar si tenemos razón, pero eso cuesta demasiada energía a nuestra mente, por lo que buscamos confirmación rápida.",
    examples: [
      "Refuerzo post-compra: Una elección siempre genera dudas. Felicita o refuerza la compra con un simple email diciendo 'Has tomado la decisión inteligente'.",
      "Alineación de valores: Detecta las creencias de tu audiencia (ej. 'lo natural es mejor') y utiliza exactamente esas palabras en tu titular principal.",
      "Testimonios espejo: Muestra opiniones de personas que se vean, hablen y piensen exactamente igual que tu cliente ideal."
    ],
    whereToUse: "Emailings transaccionales, retargeting, páginas de confirmación, testimonios."
  },
  "Efecto Von Restorff": {
    author: "Hedwig von Restorff (1933)",
    description: "Tendemos a recordar más un objeto diferente cuando lo situamos entre varios objetos similares entre sí.",
    explanation: "Conocido como el efecto del aislamiento. Cuando encontramos varios elementos similares en el mismo espacio, si hay uno que se distinga (por color, tamaño, espaciado), lo recordaremos y elegiremos con mayor facilidad.",
    examples: [
      "Destacar acciones clave: Haz que el botón de tu CTA principal o el plan de suscripción que quieres vender sea visualmente distintivo (color rompedor).",
      "Reducir competencia visual: Cuando hay varias opciones, evita que todos los elementos visuales compitan entre sí para asegurar que la atención va al producto estrella.",
      "Modificación de textos: Destacar textos con negritas, subrayados o un emoji aislado logra desviar el enfoque exactamente hacia el beneficio clave."
    ],
    whereToUse: "Homepages, comparadores, simuladores, páginas de precios, listas de características."
  },
  "Brecha de empatía": {
    author: "George Loewenstein (1999)",
    description: "Somos incapaces de identificar correctamente cómo impactan nuestras emociones en nuestro comportamiento.",
    explanation: "Subestimamos el impacto de los estados emocionales ('caliente' vs 'frío') en nuestras decisiones futuras. Hacemos previsiones basadas en cómo nos sentimos ahora.",
    examples: [
      "Gestión del humor: Logra que tus usuarios estén de buen humor antes de pedirles una decisión (micro-interacciones divertidas, copy ingenioso).",
      "Ejemplos emocionales: Pon ejemplos narrativos para que la persona pueda imaginar vívidamente cómo se sentiría si ya estuviera usando tu producto.",
      "Reducción de fricción: No pidas datos complejos cuando el usuario esté en un 'estado caliente' de compra por impulso."
    ],
    whereToUse: "Encuestas, landings, procesos de registro, homepages, anuncios."
  },
  "Sesgo de atención": {
    author: "John Ridley Stroop (1935)",
    description: "A menudo dirigimos nuestra atención más a algunas cosas que a otras, concentrándonos en detalles que no son importantes.",
    explanation: "Nuestra atención es un recurso limitado. Nuestra mente trata de descubrir constantemente qué es lo más importante por estímulos externos (amenazas) o procesos internos (urgencia, tristeza).",
    examples: [
      "Reducción de carga: Reduce la información y céntrate en dar conjuntos de datos visuales: uno con información esencial y otro oculto en un 'Ver más'.",
      "Personalización emocional: Haz un conjunto de información con enfoque positivo para perfiles optimistas y otro con enfoque preventivo para conservadores.",
      "Señales direccionales: Usa flechas, la mirada de un modelo fotográfico o colores vibrantes para secuestrar la atención hacia el botón de compra."
    ],
    whereToUse: "Homepages, páginas de categoría, comparadores, emailings, comunicaciones."
  },
  "Efecto de contraste": {
    author: "Ibn al-Haytham (Siglo XI)",
    description: "A nuestra mente le encanta contrastar y comparar para poder determinar de una manera rápida si es una buena opción.",
    explanation: "Distorsionamos nuestra percepción de algo cuando lo comparamos con otra cosa, porque se incrementan las diferencias entre ambos en cualquier cualidad abstracta (precio, características).",
    examples: [
      "Contraste de valores: Haz que tu producto se destaque usando tablas comparativas para facilitar la comprensión visual de tu superioridad.",
      "Anclaje de la competencia: Muestra los precios (reales) más caros de la competencia al lado de tu oferta para que el contraste la haga irresistible.",
      "Tangibilización: Para productos muy innovadores, la decisión es difícil porque no saben con qué compararlo. Añade tú la comparación mental (ej. 'El Airbnb de los coches')."
    ],
    whereToUse: "Homepages, páginas de categoría, comparadores, simuladores, páginas de precios."
  },
  "Efecto avestruz": {
    author: "Dan Galai & Orly Sade (2006)",
    description: "Las personas solemos evitar la información negativa, incluso el feedback, y enterramos la cabeza en el suelo para no enfrentarnos al problema.",
    explanation: "Vivimos con predisposición hacia lo positivo y evitamos la información que causa disonancia. Esto nos lleva a ignorar advertencias para proteger nuestro estado de ánimo actual.",
    examples: [
      "Estructura del mensaje (Sandwich): Antes de dar un feedback negativo (ej. un error de validación en un formulario), envuélvelo en micro-copys positivos.",
      "Enfoque a largo plazo: Céntrate en el panorama general de los beneficios al comunicar los costes ocultos o las tarifas de instalación.",
      "Pagos fraccionados: Oculta el dolor del gasto total ofreciendo pagos fraccionados (Klarna, Scalapay) para que el usuario evite la 'información negativa' del precio total."
    ],
    whereToUse: "Landing pages, emailings, pasarelas de pago, soporte técnico."
  },

  // --- NO HAY SUFICIENTE SENTIDO ---
  "Efecto de halo": {
    author: "Edward Thorndike (1920)",
    description: "Las impresiones positivas que construimos sobre marcas o productos en un aspecto concreto influyen sobre cómo los percibimos en el resto.",
    explanation: "Es un proceso de percepción constructiva. Cuando vemos una marca que cuida el diseño (o el medio ambiente), nuestra mente asume automáticamente que sus servidores, su equipo y su tecnología también son excelentes.",
    examples: [
      "Diseño visual impecable: Realiza un diseño UI extremadamente cuidado para lograr que los usuarios perciban el sistema completo como más intuitivo y seguro.",
      "Excelencia focalizada: Logra que un solo aspecto de tu organización (ej. atención al cliente) sea extraordinario; contagiará la percepción del resto de operaciones.",
      "Asociación de autoridad: Pon logotipos de partners reconocidos en el pie de página para que el 'Halo' de su reputación bañe tu marca."
    ],
    whereToUse: "Namings, páginas de producto, homepages, páginas de categoría, diseño visual."
  },
  "Contabilidad mental": {
    author: "Richard Thaler (2017)",
    description: "Tendemos a asignar un valor subjetivo a nuestro dinero, contradiciendo la realidad de la economía básica.",
    explanation: "La forma en que gastamos está sujeta a reglas según cómo ganemos el dinero o cómo nos haga sentir. Gastamos con más despreocupación el dinero ganado en un sorteo que el ganado con el trabajo, aunque sea el mismo importe.",
    examples: [
      "Tarjetas regalo: Ofrece Gift Cards. Quien la recibe tenderá a gastarla sin fricción, ya que la categoriza mentalmente como 'dinero regalado', no 'dinero ahorrado'.",
      "Resaltar el 'trato justo': Destaca qué ventaja extra obtienen (ahorro de tiempo/esfuerzo) porque les preocupa mucho sentir que consiguen un 'buen trato'.",
      "Monederos virtuales: Transforma el dinero real en 'Puntos' o 'Créditos' de plataforma. Al pagar en créditos, la percepción de pérdida económica disminuye."
    ],
    whereToUse: "Ecommerce, carritos de compra, páginas de producto, landings, fidelidad."
  },
  "Sesgo de supervivencia": {
    author: "Abraham Wald (II Guerra Mundial)",
    description: "Tendemos a considerar un grupo de datos exitoso como si fuera la totalidad de los datos, invisibilizando los fracasos.",
    explanation: "Nos fijamos en la parte visible de lo que nos muestran y la asumimos como la realidad, ignorando por completo la enorme cantidad de ejemplos que no lograron sobrevivir al proceso.",
    examples: [
      "Gestión de métricas (Interno): En el análisis de embudos, no mires solo qué hicieron los que compraron; analiza minuciosamente a los que abandonaron para entender el problema real.",
      "Casos de éxito curados (Ventas): Muestra historias destacadas de clientes que triunfaron masivamente con tu software para crear una percepción de que 'el éxito está garantizado'.",
      "Derribo de objeciones: Sé transparente admitiendo qué perfiles NO triunfan con tu producto. Aumentará dramáticamente tu credibilidad con los que sí encajan."
    ],
    whereToUse: "Informes de analítica, landing pages (sección casos de éxito), definición de KPIs."
  },
  "Sesgo de proyección": {
    author: "Loewenstein, O'Donoghue & Rabin (2003)",
    description: "Suponemos que nuestros gustos, preferencias o estados emocionales van a ser los mismos en el futuro que ahora mismo.",
    explanation: "Utilizamos nuestras emociones actuales como puntos de anclaje para predecir el futuro. Por eso compramos de más en el supermercado si vamos con hambre.",
    examples: [
      "Ofertas post-compra: Tras una buena experiencia de compra, ofrece un descuento inmediato (upsell) para que el usuario proyecte su satisfacción actual en la próxima compra.",
      "Marketing estacional reactivo: Adapta la venta (banners, ads) en base al clima local del usuario (ej. mostrar paraguas si llueve donde están); proyectarán esa necesidad de forma prolongada.",
      "Venta de seguros: Haz consciente al usuario de que su situación futura será vulnerable (mostrar riesgos) para que contrate protección proyectando esa preocupación."
    ],
    whereToUse: "Páginas de producto, homepages, procesos de compra, carritos de compra."
  },
  "Ilusión de agrupación": {
    author: "Thomas Gilovich (1985)",
    description: "Tendencia a ver patrones significativos en conjuntos de datos o eventos que en realidad son aleatorios.",
    explanation: "Nuestra mente odia el caos, así que conecta puntos donde no los hay para construir historias. Conocida coloquialmente como 'La falacia del francotirador de Texas'.",
    examples: [
      "Storytelling con datos: Agrupa tres características técnicas aisladas y ponles un nombre propio ('Tecnología Tri-Core Shield') para que el usuario perciba un patrón de seguridad total.",
      "Visualización de rachas: En plataformas de inversión o juego, mostrar los últimos 3 resultados positivos seguidos hará creer al usuario que hay una tendencia imparable.",
      "Agrupación de testimonios: Coloca 3 testimonios seguidos de clientes del mismo sector (ej. Dentistas). El prospecto creerá que tu software es 'el estándar de la industria odontológica'."
    ],
    whereToUse: "Presentaciones de ventas, dashboard de estadísticas, secciones de social proof."
  },
  "Pareidolia": {
    description: "El fenómeno psicológico donde la mente percibe un patrón familiar (generalmente rostros) donde no existe ninguno.",
    explanation: "Una herramienta evolutiva que nos hacía buscar rostros de depredadores en la maleza. Hoy, nos hace ver caras en los enchufes eléctricos o en los parachoques de los coches.",
    examples: [
      "Antropomorfismo en el diseño de producto: Diseña el frontal de tu producto (ej. una cafetera o un coche) para que sutilmente sugiera un rostro sonriente, generando simpatía inconsciente.",
      "Iconografía empática: Usa iconos curvos que recuerden a formas humanas para representar servicios abstractos (ej. soporte al cliente).",
      "Eyetracking en UI: Los usuarios mirarán hacia donde miren los 'ojos' en la página, incluso si esos ojos están formados por la composición abstracta de dos botones y una línea."
    ],
    whereToUse: "Diseño industrial de productos, diseño de logotipos, composición de Hero Sections."
  },
  "Efecto de homogeneidad del exogrupo": {
    description: "La tendencia a ver a los miembros de otros grupos como más similares entre sí que a los miembros del propio grupo.",
    explanation: "Pensamos 'Nosotros somos diversos y únicos, ellos son todos iguales'. Facilita la creación de tribus y la polarización.",
    examples: [
      "Creación de enemigos comunes: Posiciona tu software como la herramienta de 'los creadores libres' (Endogrupo diverso) frente a 'las corporaciones grises y aburridas' (Exogrupo homogéneo).",
      "Segmentación agresiva: En tus anuncios, usa frases como 'No seas como el 90% de las agencias que usan plantillas'.",
      "Fidelización tribal: Crea foros privados VIP donde tus clientes sientan que pertenecen a una élite única, distanciándose del 'resto del mercado'."
    ],
    whereToUse: "Copywriting de posicionamiento (Us vs Them), comunidades privadas, manifiestos de marca."
  },
  "Maldición del conocimiento": {
    author: "Colin Camerer, George Loewenstein & Martin Weber (1989)",
    description: "Cuando sabemos algo muy bien, nos resulta extremadamente difícil imaginar cómo es no saberlo.",
    explanation: "El sesgo que arruina la mayoría de las páginas de producto B2B tecnológicas. Los expertos usan jerga incomprensible olvidando que el cliente parte de cero.",
    examples: [
      "Auditorías de la abuela: Pide a alguien ajeno a la industria que lea tu landing page. Si no entiende qué vendes en 5 segundos, reescribe el texto completo.",
      "Sustitución de jerga: Cambia 'Arquitectura Cloud Multi-Tenant' por 'Tus datos seguros y accesibles sin necesidad de instalar nada'.",
      "Tooltips educativos: Si debes usar un término técnico complejo por fuerza mayor, acompáñalo siempre de un pequeño icono [?] que lo explique en palabras de niño de 10 años."
    ],
    whereToUse: "Redacción de beneficios (Copywriting), FAQs, manuales de usuario, Onboarding."
  },

  // --- NECESIDAD DE ACTUAR RÁPIDO ---
  "Falacia del costo hundido": {
    author: "Richard Thaler (1980)",
    description: "Solemos continuar una acción si ya hemos invertido tiempo, esfuerzo o dinero en ella, aunque ya no nos beneficie.",
    explanation: "Estamos influenciados por nuestras emociones. Nos sentimos arrepentidos si no terminamos lo que empezamos. Nos enfocamos en las acciones pasadas (la inversión perdida) en lugar de lo que nos beneficiará en el futuro.",
    examples: [
      "Uso de emociones racionales: Anticipa lo que pasará si continúa con la decisión frente a si la abandona (ej. 'Sabemos que cuesta cambiar de software, pero seguir con el actual te cuesta 10h semanales').",
      "Inversión de tiempo (Barras de progreso): Muestra el porcentaje completado en un onboarding ('Perfil al 80%'). Les dolerá abandonar tras el tiempo invertido.",
      "Sistemas de niveles y puntos: En e-learning o e-commerce, avisa que 'Perderán su categoría Gold' si no realizan una acción, aprovechando el esfuerzo ya gastado."
    ],
    whereToUse: "Emailings de retención, perfiles de usuario, notificaciones push, programas VIP."
  },
  "Aversión a la pérdida": {
    author: "Daniel Kahneman & Amos Tversky (1979)",
    description: "Nos duele perder el doble de lo que nos gusta ganar.",
    explanation: "Evitamos las pérdidas a toda costa. Las personas sentimos el dolor de la pérdida de forma mucho más intensa que el placer de una ganancia equivalente, motivando la acción urgente para proteger lo que consideramos nuestro.",
    examples: [
      "Ofertas limitadas explícitas: Crea urgencia real ('Termina a medianoche'). A los usuarios les dolerá intensamente perder ese beneficio inmediato.",
      "Modelos Freemium: Deja probar el producto de forma completa. Cuando alcancen el límite, el 'Efecto de dotación' hará que les duela perder la herramienta que ya sentían suya.",
      "Copys en negativo: 'Estás perdiendo 500€ al mes por no usar X' genera más clics que 'Gana 500€ al mes'."
    ],
    whereToUse: "Páginas de precios, formularios de registro, landings, pop-ups de exit-intent."
  },
  "Efecto IKEA": {
    author: "Norton, Mochon & Ariely (2012)",
    description: "Damos mucho más valor a las cosas que hemos ayudado a crear o configurar personalmente.",
    explanation: "Necesitamos sentirnos competentes. Justificamos nuestro esfuerzo dándole más valor del que tiene al resultado final porque existe una conexión psicológica al haber participado en su génesis.",
    examples: [
      "Plantillas base modificables: Proporciona materiales listos pero personalizables. Permite que el usuario arme su primer dashboard en 2 minutos para que se sienta el 'creador'.",
      "Personalizadores de producto: Deja que tus clientes graben sus iniciales o elijan los colores de las piezas de tu producto físico.",
      "Feedback integrado: Pide su opinión para votar el próximo 'Feature' del producto. Sentirán que el software lo han construido parcialmente ellos."
    ],
    whereToUse: "Procesos de onboarding, configuradores e-commerce, comunidades web."
  },
  "Sesgo del statu quo": {
    author: "W. Samuelson & R. Zeckhauser (1988)",
    description: "Preferimos que nuestro entorno y situación permanezcan exactamente como ya están, rechazando los cambios.",
    explanation: "Cualquier cambio se percibe como una pérdida de energía. Nos facilita la toma de decisiones, especialmente cuando nos sentimos abrumados. Si nos dan una decisión premarcada, la seguiremos para no gastar energía mental.",
    examples: [
      "Opciones premarcadas: En formularios, deja el 'Sí, quiero recibir novedades' o el plan anual seleccionado por defecto. La inmensa mayoría no lo tocará.",
      "Campañas anti-abandono: Envía emails recordando a tus clientes activos por qué confiaron en ti para reforzar el status quo frente a los intentos de la competencia.",
      "Reducción de riesgo de cambio: Ofrece un 'Servicio de migración gratuita y sin cortes' para eliminar el miedo operativo de moverse de su plataforma actual a la tuya."
    ],
    whereToUse: "Carritos de compra, formularios, flujos de suscripción, páginas de configuración."
  },
  "Efecto señuelo": {
    author: "Huber, Payne & Puto (1982)",
    description: "Nuestra decisión cambia al añadir una opción inferior (señuelo) diseñada para hacer brillar a la opción principal.",
    explanation: "Cuando existen dos alternativas (Básico 10€, Premium 25€), añadir una tercera opción desequilibrada (Pro sin soporte 24€) influye en que percibamos la Premium como una ganga espectacular.",
    examples: [
      "Variantes de precio medio: Agrega una tercera opción en el Pricing que esté estratégicamente ubicada cerca del plan más caro, pero con menos valor, forzando el 'upsell' lógico.",
      "Efecto precio cero: Combínalo añadiendo características 'gratis' al plan principal. El plan señuelo no las tendrá, destruyendo su atractivo comparativo.",
      "Planes Enterprise inalcanzables: Poner un plan 'Corporate' a 2000€/mes hace que el plan de 99€/mes parezca una decisión segura y económica para la PYME."
    ],
    whereToUse: "Páginas de precios (SaaS), menús de restaurantes, venta de paquetes (Bundles)."
  },
  "Descuento hiperbólico": {
    author: "Richard Herrnstein (1961)",
    description: "Valoramos más las recompensas inmediatas que las futuras, incluso cuando las inmediatas son cuantitativamente más pequeñas.",
    explanation: "Solemos ser reacios al riesgo y preferimos la gratificación segura en el momento. 'Pájaro en mano'. Esperar es difícil e inseguro para nuestra mente primitiva.",
    examples: [
      "Recompensa inmediata: Si vendes una membresía anual, regala un eBook de alto valor descargable en el segundo 1 tras el pago. Satisface el ansia inmediata.",
      "Envíos Prime: Ofrece entrega al día siguiente. Los usuarios añadirán más productos irracionalmente solo para alcanzar el mínimo de envío gratuito y rápido.",
      "Compre ahora, pague después (BNPL): Elimina el dolor inmediato del pago (Klarna, Clearpay) pero entrega la recompensa (el producto) hoy."
    ],
    whereToUse: "Ecommerce checkout, modelos de suscripción, programas de puntos."
  },
  "Ley de la trivialidad": {
    author: "C. Northcote Parkinson (1957)",
    description: "Las organizaciones y personas dan un peso desproporcionado a cuestiones triviales y fáciles, ignorando los problemas complejos.",
    explanation: "Conocida como la 'Ley del cobertizo de bicicletas'. Discutimos el color de un botón durante días porque es fácil de entender, pero aprobamos un presupuesto nuclear en 5 minutos porque es incomprensible. Elegimos la ruta mental más fácil.",
    examples: [
      "Evitar la parálisis por opciones: No des al usuario a elegir entre 15 combinaciones menores de color en el primer paso del carrito; ofrécele solo 2 caminos principales (Ej. 'Home' o 'Business').",
      "Resumen ejecutivo forzado: Oculta las características técnicas en pestañas secundarias y muestra únicamente 3 viñetas con beneficios claros.",
      "Selección pre-empaquetada: Muestra etiquetas de 'Elección del Experto' para evitar que el usuario se congele evaluando trivialidades técnicas."
    ],
    whereToUse: "Diseño de funnels, configuradores de producto, tablas de precios complejas."
  },
  "Navaja de Ockham": {
    author: "Guillermo de Ockham (Siglo XIV)",
    description: "Cuando existen dos explicaciones o caminos posibles, el más simple es casi siempre el correcto (o el preferido).",
    explanation: "Nuestros cerebros están optimizados para la eficiencia energética. Ante una interfaz o un mensaje complejo, la atención colapsa. Ante la simplicidad, la conversión aumenta.",
    examples: [
      "Formularios minimalistas: Elimina todo campo que no sea de vida o muerte. Sustituye 5 campos de dirección por un autocompletado de Google Maps.",
      "Llamada a la acción única (Rule of One): Cada página de tu web debe tener un único objetivo de conversión (One CTA). Elimina toda la navegación si es una Landing Page.",
      "Copy directo: 'Compra tu billete de tren en 3 clics' siempre vencerá a una explicación de tu revolucionario algoritmo de reserva de infraestructuras ferroviarias."
    ],
    whereToUse: "Diseño UX/UI, flujos de Checkout, redacción de titulares (Copywriting)."
  },
  "Sesgo de ambigüedad": {
    author: "Daniel Ellsberg (1961)",
    description: "Evitamos instintivamente las opciones donde falta información crítica o la probabilidad de resultado es desconocida.",
    explanation: "Las personas prefieren un riesgo conocido ('hay un 50% de perder') antes que la incertidumbre total. La falta de claridad detiene en seco las conversiones.",
    examples: [
      "Micro-copy aclaratorio cerca del botón: Debajo de 'Empezar prueba gratis', escribe 'No se requiere tarjeta de crédito. Cancela en 1 clic'.",
      "Garantías de hierro: Usa páginas de políticas de envío/devolución que estén escritas en español normal, no en lenguaje legal impenetrable.",
      "Fotografía ultra-detallada: El usuario de e-commerce no puede tocar el tejido. Usa vídeos 4K y fotos de macro-detalles para destruir la ambigüedad del producto físico."
    ],
    whereToUse: "Botones de pago, páginas de política de devoluciones, FAQs, fichas de e-commerce."
  },
  "Rima como razón": {
    author: "McGlone & Tofighbakhsh (2000)",
    description: "La tendencia a percibir los enunciados que riman como más veraces e inteligentes que los que no lo hacen.",
    explanation: "La 'fluidez de procesamiento' hace que el cerebro procese el lenguaje rítmico con enorme facilidad. Esta falta de fricción se interpreta erróneamente en el subconsciente como exactitud y verdad.",
    examples: [
      "Esloganes memorables: 'El frotar se va a acabar'. La asonancia y el ritmo generan un impacto duradero en la memoria de marca.",
      "Titulares con cadencia: Usa la regla de tres y la simetría métrica en tus H1 (Hero Sections) para que al leerlos en voz alta suenen redondos y musicales.",
      "Nombres de marca fonéticos: Usa iteraciones rítmicas (Coca-Cola, KitKat, PayPal) para reducir el costo cognitivo de memorización."
    ],
    whereToUse: "Naming, claims publicitarios, asuntos de email, redacción de viñetas de venta."
  },
  "Efecto de conjunción": {
    author: "Amos Tversky & Daniel Kahneman (1983)",
    description: "La falacia lógica de asumir que las condiciones específicas y combinadas son más probables que una condición general aislada.",
    explanation: "La historia rica en detalles parece mucho más realista a nuestra mente narrativa, incluso si estadísticamente añadir restricciones reduce las probabilidades reales.",
    examples: [
      "Segmentación láser en Copy: En lugar de decir 'Software para empresas', di 'Software para Agencias de Marketing de más de 10 empleados cansadas de perder horas facturables'. Se sentirán identificados irremediablemente.",
      "Testimonios hiper-detallados: Un caso de éxito que dice 'Juan, peluquero en Madrid, duplicó sus reservas los martes por la mañana usando nuestra app' es 10x más creíble que 'Excelente app'.",
      "Combinación de beneficios: Construye paquetes de valor que sumen beneficios concretos ('Aumenta velocidad + Reduce costes + Soporte 24h') para que la oferta parezca un 'robo'."
    ],
    whereToUse: "Generación de Avatares (Buyer Personas), páginas de venta larga (Sales Letters)."
  },
  "Sesgo de información": {
    author: "Jonathan Baron (1988)",
    description: "Tendencia a buscar incesantemente información adicional, incluso cuando dicha información no alterará en absoluto la decisión final.",
    explanation: "En la era digital, creemos que poseer más datos reduce el riesgo, lo que lleva a la 'parálisis por análisis' en los compradores compulsivos de tecnología B2B.",
    examples: [
      "Satisfacer sin saturar: Proporciona botones de 'Ver especificaciones técnicas completas' o PDFs descargables. El 80% de los usuarios no los leerá, pero su existencia calmará su necesidad de saber que los datos 'están ahí'.",
      "Indicadores de validación: Ofrece gráficos de rendimiento, comparativas complejas contra competidores o calculadoras de ROI. Alimentan la necesidad de consumir datos del usuario analítico.",
      "Cierres de venta escalonados: Para estos perfiles, el embudo debe ser largo (Webinar -> Whitepaper -> Demo Técnica -> Cierre) porque rechazan la compra impulsiva."
    ],
    whereToUse: "Venta B2B de software complejo (SaaS), embudos de nutrición de leads largos."
  },

  // --- QUÉ DEBERÍAMOS RECORDAR ---
  "Efecto de espaciado": {
    author: "Hermann Ebbinghaus (1885)",
    description: "Retenemos y aprendemos la información con una eficacia abismalmente superior cuando su estudio o exposición se espacia en el tiempo.",
    explanation: "El 'cramming' (estudiar todo de golpe) no funciona para retener a largo plazo. El cerebro necesita periodos de descanso para consolidar las redes neuronales y asentar el recuerdo de la marca.",
    examples: [
      "Email Marketing en Drip: En lugar de enviar un manual de 50 páginas al captar un Lead, envía un 'Curso de 5 días' con un tip diario por email.",
      "Retargeting Secuencial: En Ads, no muestres el mismo banner 20 veces en un día. Muestra un anuncio de presentación, a los 3 días uno de testimonios, a los 6 días una oferta.",
      "Onboarding paso a paso: En tu App, enseña el 20% de las funciones el primer día. Desbloquea los tutoriales de las funciones Pro en las semanas 2 y 3."
    ],
    whereToUse: "Automatizaciones de Email (Welcome series), campañas publicitarias, UX Onboarding."
  },
  "Regla del pico-final": {
    author: "Daniel Kahneman (1993)",
    description: "Juzgamos una experiencia basándonos únicamente en cómo nos sentimos en su momento más intenso (el pico) y en su final.",
    explanation: "Nuestra memoria descarta el promedio de la experiencia. Si una cena es normal pero el postre es increíble y el trato final espectacular, recordaremos todo el restaurante como maravilloso.",
    examples: [
      "El 'Aha-Moment': En un software, asegúrate de que el usuario logre su primera victoria pequeña (ej. crear su primer diseño en Canva) en los primeros 3 minutos. Ese será el pico emocional.",
      "Final Memorable: Cuida la 'Thank You Page' tras una compra. Añade confeti digital, un video de agradecimiento del fundador o un cupón sorpresa. Es lo último que recordarán.",
      "Soporte empático: Incluso en devoluciones o problemas, si el final de la gestión es extraordinariamente amable, la lealtad a la marca puede aumentar ('Paradox of service recovery')."
    ],
    whereToUse: "Páginas de agradecimiento, servicio de atención al cliente (Customer Success)."
  },
  "Efecto de primacía": {
    author: "Solomon Asch (1946)",
    description: "Recordamos con extrema nitidez la primera información que encontramos en una lista, condicionando la interpretación del resto.",
    explanation: "Al inicio, el cerebro está 'fresco' y no sufre de carga cognitiva. El primer dato establece el marco mental (anclaje) bajo el cual se juzgarán todos los datos subsiguientes.",
    examples: [
      "Hero Section de alto impacto: Tu H1 (titular principal) y tu subtítulo en la cabecera de la web deben contener la propuesta de valor más potente. Si fallas ahí, el resto no se lee.",
      "Ordenamiento de beneficios: En una estructura de viñetas (bullets), pon siempre tu beneficio más aplastante en el punto número uno.",
      "Estructura de precios ascendente: Muestra la métrica o el plan base más económico al principio para que el usuario sienta que tu producto es accesible desde el segundo cero."
    ],
    whereToUse: "Cabeceras (Hero sections) de Landings, listas de características, emails comerciales."
  },
  "Efecto de posición serial": {
    author: "Hermann Ebbinghaus (1885)",
    description: "Nuestra capacidad para recordar un elemento depende de su posición en una lista: recordamos el principio (primacía) y el final (recencia).",
    explanation: "Lo que está en medio se difumina en la memoria a corto plazo. Si presentas 7 beneficios, tus usuarios solo recordarán el 1, el 2, y el 7.",
    examples: [
      "Diseño de Landings Largas: Pon un titular arrollador arriba (Primacía), entierra las especificaciones técnicas aburridas en el medio, y pon garantías de hierro y un CTA masivo al pie (Recencia).",
      "Menús de Navegación: Ubica los enlaces estratégicos ('Precios', 'Prueba Gratis') en los extremos izquierdo y derecho de la barra de navegación.",
      "Emails de venta: Párrafo inicial fuerte con el dolor. Desarrollo en medio. Posdata (P.D.) con urgencia. (Las Posdatas son lo más leído de un email gracias a la recencia)."
    ],
    whereToUse: "Estructuras de ventas largas, barras de menú UI, copys en formato lista."
  }
};

// ==========================================
// FUNCIÓN GENERADORA: FUSIONA EL ÁRBOL Y LOS DATOS MASIVOS
// ==========================================
const generateBiasDatabase = () => {
  const db = {};
  let currentId = 1;

  // Recorremos el árbol para estructurar la base
  const traverse = (node) => {
    if (!node.children || node.children.length === 0) {
      const idString = currentId.toString().padStart(3, '0');
      
      // Intentamos recuperar los datos reales de nuestro diccionario gigante
      const realData = extendedBiasData[node.name];

      // Creamos la entrada base. Si realData existe, inyecta su contenido; si no, deja los campos null para que no se rendericen.
      db[node.name] = {
        id: idString,
        name: node.name,
        color: node.color,
        quadrant: node.quadrant,
        related: [], // Se calculará luego
        
        author: realData?.author || null,
        description: realData?.description || null,
        explanation: realData?.explanation || null,
        examples: realData?.examples || null,
        whereToUse: realData?.whereToUse || null
      };
      
      currentId++;
    } else {
      node.children.forEach(child => {
        child.color = child.color || node.color; 
        child.quadrant = child.quadrant || node.name;
        traverse(child);
      });
    }
  };
  traverse(codexData);

  // Calcula subcategorías para relacionarlos ("Relacionado con")
  const rawSubcategories = codexData.children.flatMap(quadrant => 
    quadrant.children.map(subcat => ({
      name: subcat.name,
      biases: subcat.children.map(c => c.name)
    }))
  );

  // Asigna los hijos de la misma subcategoría para las etiquetas
  Object.values(db).forEach(bias => {
    const parentSubcat = rawSubcategories.find(sub => sub.biases.includes(bias.name));
    if (parentSubcat) {
      bias.related = parentSubcat.biases
        .filter(n => n !== bias.name)
        .slice(0, 4)
        .map(n => ({ id: db[n].id, name: n }));
    }
  });

  return db;
};

const biasRegistry = generateBiasDatabase();

const App = () => {
  const svgRef = useRef(null);
  const containerRef = useRef(null);
  const zoomRef = useRef(null);
  const svgSelectionRef = useRef(null);
  const [selectedBias, setSelectedBias] = useState(null);
  
  const handleBiasClick = (biasName) => {
    setSelectedBias(biasRegistry[biasName]);
  };

  const closePanel = () => {
    setSelectedBias(null);
  };

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 3000;
    const height = 3000;
    
    d3.select(svgRef.current).selectAll("*").remove();

    const svg = d3.select(svgRef.current)
      .attr("viewBox", [-width / 2, -height / 2, width, height])
      .style("font-family", "system-ui, -apple-system, sans-serif")
      .style("background-color", "transparent"); 

    const g = svg.append("g");
    
    const zoom = d3.zoom()
      .scaleExtent([0.2, 3]) 
      .on("zoom", (event) => {
        g.attr("transform", event.transform);
      });

    svg.call(zoom);
    zoomRef.current = zoom;
    svgSelectionRef.current = svg;

    const initialScale = 0.35;
    svg.call(zoom.transform, d3.zoomIdentity.scale(initialScale));

    const radius = 1200; 

    const cluster = d3.cluster()
      .size([2 * Math.PI, radius])
      .separation((a, b) => {
        if (a.parent?.parent !== b.parent?.parent) return 10;
        if (a.parent !== b.parent) return 3;
        return 1;
      });

    const root = d3.hierarchy(codexData);
    cluster(root);

    root.children.forEach(quadrant => {
      quadrant.descendants().forEach(descendant => {
        descendant.data.color = quadrant.data.color;
      });
    });

    // Líneas
    g.append("g")
      .attr("fill", "none")
      .attr("stroke-opacity", 0.4) 
      .attr("stroke-width", 1.5)
      .selectAll("path")
      .data(root.links())
      .join("path")
      .attr("d", d3.linkRadial()
          .angle(d => d.x)
          .radius(d => d.y)
      )
      .attr("stroke", d => d.target.data.color || "#334155");

    // Etiquetas Intermedias
    const intermediateNodes = root.descendants().filter(d => d.depth === 2);
    
    const nodeGroup = g.append("g")
      .selectAll("g")
      .data(intermediateNodes)
      .join("g")
      .attr("transform", d => {
        const intermediateRadius = 750; 
        const angle = d.x - Math.PI / 2;
        return `translate(${intermediateRadius * Math.cos(angle)},${intermediateRadius * Math.sin(angle)})`;
      });

    const foWidth = 200;
    const foHeight = 80;

    nodeGroup.append("foreignObject")
      .attr("x", -foWidth / 2)
      .attr("y", -foHeight / 2)
      .attr("width", foWidth)
      .attr("height", foHeight)
      .append("xhtml:div")
      .style("width", "100%")
      .style("height", "100%")
      .style("display", "flex")
      .style("align-items", "center")
      .style("justify-content", "center")
      .style("text-align", "center")
      .style("font-size", "15px")
      .style("font-weight", "600")
      .style("color", "#f8fafc")
      .style("background-color", "rgba(30, 41, 59, 0.85)") 
      .style("padding", "8px")
      .style("border-radius", "8px")
      .style("box-shadow", "0 4px 6px -1px rgba(0,0,0,0.5)")
      .style("border", d => `1px solid ${d.data.color}50`)
      .style("pointer-events", "none") 
      .html(d => d.data.name);

    const leafNodesData = root.descendants().filter(d => !d.children && d.depth > 2);
    
    const leafGroup = g.append("g")
      .selectAll("g")
      .data(leafNodesData)
      .join("g")
      .attr("transform", d => `rotate(${d.x * 180 / Math.PI - 90}) translate(${d.y},0)`);

    leafGroup.append("circle")
      .attr("fill", d => d.data.color)
      .attr("r", 8)
      .attr("stroke", "#1e293b") 
      .attr("stroke-width", 2);

    const isLeft = d => d.x >= Math.PI;

    const labelGroup = leafGroup.append("g")
      .attr("transform", d => isLeft(d) ? "rotate(180)" : null);

    const badgeWidth = 44; 
    const badgeHeight = 24;
    const gap = 15;

    labelGroup.append("rect")
      .attr("fill", d => d.data.color)
      .attr("rx", 4) 
      .attr("width", badgeWidth)
      .attr("height", badgeHeight)
      .attr("y", -badgeHeight / 2)
      .attr("x", d => isLeft(d) ? -gap - badgeWidth : gap);

    labelGroup.append("text")
      .text(d => biasRegistry[d.data.name]?.id || "000") 
      .attr("fill", "#ffffff")
      .attr("font-size", "13px")
      .attr("font-weight", "900")
      .attr("font-family", "monospace") 
      .attr("text-anchor", "middle")
      .attr("dominant-baseline", "central")
      .attr("x", d => isLeft(d) ? -gap - badgeWidth / 2 : gap + badgeWidth / 2)
      .attr("y", 1); 

    const leafTexts = labelGroup.append("text")
      .attr("dy", "0.31em")
      .attr("x", d => isLeft(d) ? -gap - badgeWidth - 12 : gap + badgeWidth + 12) 
      .style("text-anchor", d => isLeft(d) ? "end" : "start")
      .text(d => d.data.name)
      .style("font-size", "28px") 
      .style("font-weight", "600")
      .style("fill", d => d.data.color)
      .style("cursor", "pointer")
      .style("transition", "all 0.2s ease");

    leafTexts
      .on("mouseover", function() {
        d3.select(this)
          .style("font-weight", "900")
          .style("fill", "#ffffff")
          .style("text-shadow", "0px 0px 10px rgba(255,255,255,0.4)");
      })
      .on("mouseout", function(event, d) {
        d3.select(this)
          .style("font-weight", "600")
          .style("fill", d.data.color)
          .style("text-shadow", "none");
      })
      .on("click", (event, d) => {
        handleBiasClick(d.data.name);
      });

  }, []);

  return (
    // FONDO: Slate-800 (#1e293b) para crear buen contraste de profundidad con el panel lateral oscuro.
    <div className="relative w-full h-screen bg-[#1e293b] overflow-hidden font-sans" ref={containerRef}>
      
      {/* HUD: Títulos de Cuadrantes */}
      <div className="absolute top-8 left-8 z-40 pointer-events-none">
        <h2 className="text-2xl font-bold uppercase tracking-wider text-[#8064A2]">Qué Deberíamos<br/>Recordar?</h2>
      </div>
      <div className="absolute top-8 right-8 z-40 text-right pointer-events-none">
        <h2 className="text-2xl font-bold uppercase tracking-wider text-[#4F81BD]">Demasiada<br/>Información</h2>
      </div>
      <div className="absolute bottom-8 left-8 z-40 pointer-events-none">
        <h2 className="text-2xl font-bold uppercase tracking-wider text-[#C0504D]">Necesidad de<br/>Actuar Rápido</h2>
      </div>
      <div className="absolute bottom-8 right-8 z-40 text-right pointer-events-none">
        <h2 className="text-2xl font-bold uppercase tracking-wider text-[#9BBB59]">No Hay Suficiente<br/>Sentido</h2>
      </div>

      {/* Título Central HUD */}
      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 z-40 bg-[#0f172a]/95 px-8 py-3 rounded-full shadow-lg pointer-events-none border border-slate-700/50 backdrop-blur-md">
        <h1 className="text-xl font-black text-slate-100 tracking-widest uppercase">Códice de Sesgos Cognitivos</h1>
      </div>

      {/* Controles Flotantes */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-40 bg-[#0f172a]/95 shadow-lg rounded-full px-4 py-2 flex items-center gap-4 text-sm text-slate-300 border border-slate-700/50 backdrop-blur-md">
        <button 
          onClick={() => svgSelectionRef.current?.transition().duration(300).call(zoomRef.current.scaleBy, 0.7)}
          className="w-8 h-8 flex items-center justify-center hover:bg-slate-700 hover:text-white rounded-full transition-colors font-bold text-xl cursor-pointer"
          title="Alejar"
        >
          -
        </button>
        <div className="flex items-center gap-2 px-2 border-x border-slate-600">
          <Search size={16} />
          <span className="font-medium">Arrastra para moverte</span>
        </div>
        <button 
          onClick={() => svgSelectionRef.current?.transition().duration(300).call(zoomRef.current.scaleBy, 1.3)}
          className="w-8 h-8 flex items-center justify-center hover:bg-slate-700 hover:text-white rounded-full transition-colors font-bold text-xl cursor-pointer"
          title="Acercar"
        >
          +
        </button>
      </div>

      <div className="w-full h-full cursor-move relative z-10">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 opacity-15">
          <Brain size={300} color="#94a3b8" strokeWidth={1} />
        </div>
        <svg ref={svgRef} className="w-full h-full relative z-10"></svg>
      </div>

      {/* PANEL LATERAL DE DETALLES - Fondo casi negro (#1a202c) para destacar en primer plano */}
      {selectedBias && (
        <div className="absolute top-0 right-0 h-full w-[450px] bg-[#1a202c] shadow-[-15px_0_30px_rgba(0,0,0,0.5)] z-50 transform transition-transform flex flex-col border-l border-slate-700/50">
          
          <div className="relative p-8 pb-6 border-b border-gray-700/50" style={{ borderTop: `6px solid ${selectedBias.color}` }}>
            <button 
              onClick={closePanel}
              className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>
            
            <div className="flex justify-between items-start mb-1 pr-8">
              <h2 className="text-2xl font-bold text-white uppercase tracking-wide leading-tight">
                {selectedBias.name}
              </h2>
              <span className="text-4xl font-black text-gray-600 opacity-50 ml-4 font-mono leading-none">
                {selectedBias.id}
              </span>
            </div>
            {/* Solo mostramos autor si existe en la base de datos extendida */}
            {selectedBias.author && (
              <p className="text-xs tracking-[0.2em] text-gray-400 uppercase font-semibold mt-2">
                {selectedBias.author}
              </p>
            )}
          </div>

          <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
            
            {/* DESCRIPCIÓN Y EXPLICACIÓN CIENTÍFICA */}
            {selectedBias.description && (
              <div className="mb-8 bg-slate-800/30 p-5 rounded-lg border border-slate-700/50">
                <p className="text-slate-100 text-sm leading-relaxed font-medium mb-3">
                  {selectedBias.description}
                </p>
                {selectedBias.explanation && (
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {selectedBias.explanation}
                  </p>
                )}
              </div>
            )}

            {/* RELACIONADOS (Familia cognitiva del mismo cuadrante interno) */}
            {selectedBias.related && selectedBias.related.length > 0 && (
              <div className="mb-8">
                <h3 className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-3">
                  Relacionado Con
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedBias.related.map((rel, idx) => (
                    <button 
                      key={idx}
                      onClick={() => handleBiasClick(rel.name)}
                      className="flex items-center gap-2 bg-[#2d3748] hover:bg-slate-600 border border-slate-600 text-xs text-white px-3 py-1.5 rounded transition-colors"
                    >
                      <span className="font-mono text-gray-400 font-bold" style={{color: rel.color}}>{rel.id}</span>
                      <span>{rel.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* EJEMPLOS DE USO EN CRO */}
            {selectedBias.examples && (
              <div className="mb-8">
                <h3 className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-4 text-[#38bdf8]">
                  Ejemplos de Uso en CRO
                </h3>
                <div className="space-y-4">
                  {selectedBias.examples.map((example, idx) => {
                    // Si el ejemplo viene formateado como "Título: descripción", ponemos el título en negrita.
                    const parts = example.split(":");
                    if(parts.length > 1) {
                      const [title, ...rest] = parts;
                      return (
                        <div key={idx} className="text-slate-300 text-sm leading-relaxed p-3 bg-slate-800/50 rounded border-l-2 border-[#38bdf8]">
                          <strong className="text-white font-semibold">{title}:</strong> {rest.join(":")}
                        </div>
                      );
                    }
                    return (
                      <div key={idx} className="text-slate-300 text-sm leading-relaxed p-3 bg-slate-800/50 rounded border-l-2 border-[#38bdf8]">
                        {example}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* DÓNDE UTILIZARLO ESTRATÉGICAMENTE */}
            {selectedBias.whereToUse && (
              <div className="bg-[#2d3748] rounded-lg p-5 border border-slate-600/50 shadow-inner">
                <h3 className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-3 text-[#fbbf24]">
                  Dónde Utilizarlo
                </h3>
                <p className="text-slate-200 text-sm leading-relaxed font-medium">
                  {selectedBias.whereToUse}
                </p>
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
};

export default App;
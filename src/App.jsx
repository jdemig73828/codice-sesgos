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

const generateBiasDatabase = () => {
  const db = {};
  let currentId = 1;

  const traverse = (node) => {
    if (!node.children || node.children.length === 0) {
      const idString = currentId.toString().padStart(3, '0');
      db[node.name] = {
        id: idString,
        name: node.name,
        color: node.color,
        quadrant: node.quadrant,
        author: "Investigación Pendiente",
        related: [],
        examples: [
          `Ejemplo 1: Utiliza el concepto de ${node.name} en tus titulares para captar la atención inicial del usuario antes de que haga scroll.`,
          `Ejemplo 2: Aplica este principio en los flujos de onboarding (registro) para reducir la fricción cognitiva del usuario nuevo.`,
          `Ejemplo 3: Crea tests A/B en tus llamadas a la acción (CTAs) evaluando cómo la presencia de este sesgo altera el CTR.`
        ],
        whereToUse: "Páginas de producto, correos de retención, modales de confirmación, arquitectura de menús de navegación."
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

  // --- BASE DE DATOS MANUAL DE MARKETING ---
  const injectData = (name, data) => { if (db[name]) Object.assign(db[name], data); };

  injectData("Anclaje", {
    author: "Tversky & Kahneman (1974)",
    examples: [
      "Ejemplo 1: En las tablas de precios, muestra primero la opción más cara. Al ver un precio de 99€, el plan de 29€ parecerá una ganga (Efecto de anclaje inicial).",
      "Ejemplo 2: Muestra el precio antiguo tachado (~~120€~~ 89€) en los e-commerces. El cerebro usa el 120 como ancla de valor.",
      "Ejemplo 3: Al pedir donaciones o propinas en check-out, sugiere cifras altas por defecto (10€, 20€, 50€). Aumenta el promedio de aportación."
    ],
    whereToUse: "Páginas de precios (Pricing), fichas de producto (E-commerce), propuestas comerciales (B2B), negociaciones de presupuestos."
  });

  injectData("Aversión a la pérdida", {
    author: "Kahneman & Tversky (1979)",
    examples: [
      "Ejemplo 1: En lugar de decir 'Ahorra 100€ comprando hoy', usa 'No pierdas 100€; la oferta termina a medianoche'. Duele más perder que dejar de ganar.",
      "Ejemplo 2: Ofrece pruebas gratuitas (Free Trials). Una vez que el usuario se acostumbra al software, cancelarlo se siente como una pérdida de algo que ya le pertenece.",
      "Ejemplo 3: En el check-out o carrito abandonado, avisa: 'Tu carrito expirará en 10 minutos y los artículos no estarán reservados'."
    ],
    whereToUse: "Campañas de email de carritos abandonados, pop-ups de salida (Exit-intent), cuenta atrás en Landings, Trials de SaaS."
  });

  injectData("Efecto Von Restorff", {
    author: "Hedwig von Restorff (1933)",
    examples: [
      "Ejemplo 1: En una tabla de precios con 3 columnas grises, pinta la columna del plan que quieres vender de un color brillante y ponle una etiqueta 'Más popular'.",
      "Ejemplo 2: Haz que el botón principal de Call To Action (Ej. 'Comprar') sea de un color que rompa con la paleta armónica del resto de la web.",
      "Ejemplo 3: En un listado monótono de beneficios en texto, añade un icono o un micro-vídeo al beneficio más importante."
    ],
    whereToUse: "Tablas de Pricing, Call to Actions (CTAs), menús de navegación, listas de características (Features)."
  });

  injectData("Efecto señuelo", {
    author: "Huber, Payne & Puto (1982)",
    examples: [
      "Ejemplo 1: Si ofreces Web Básica (500€) y Web Pro (1000€), añade una opción 'Señuelo': Web Pro sin soporte (950€). Nadie la comprará, pero la Pro (1000€) parecerá infinitamente mejor.",
      "Ejemplo 2: El clásico del cine: Palomitas Pequeñas (3€), Medianas (6.50€), Grandes (7€). La mediana solo existe para que la grande parezca una oferta irrechazable.",
      "Ejemplo 3: Suscripciones de medios: Solo Digital (5€), Solo Papel (10€), Papel + Digital (10€). La opción 2 empuja masivamente a la opción 3."
    ],
    whereToUse: "Páginas de suscripción (SaaS), Upsells en carritos, menús de restaurantes digitales, venta de servicios escalonados."
  });

  injectData("Efecto IKEA", {
    author: "Norton, Mochon, Ariely (2011)",
    examples: [
      "Ejemplo 1: En tu SaaS, haz que el usuario configure su panel de control en los primeros 3 minutos. Al haber 'construido' su espacio, le costará más abandonarlo.",
      "Ejemplo 2: Venta de zapatillas (Nike By You): Permite al usuario personalizar colores. Valorarán el producto mucho más que el modelo estándar de tienda.",
      "Ejemplo 3: Creadores de currículums o webs (Wix, Canva): El proceso de arrastrar y soltar genera un vínculo psicológico con el diseño final."
    ],
    whereToUse: "Onboarding de aplicaciones web, configuradores de productos, comunidades virtuales, retención de clientes."
  });

  injectData("Falacia del costo hundido", {
    author: "Hal Arkes & Catherine Blumer (1985)",
    examples: [
      "Ejemplo 1: Muestra barras de progreso (Ej. 'Perfil completado al 80%'). El usuario no querrá abandonar tras haber invertido tiempo en llegar hasta el 80%.",
      "Ejemplo 2: En juegos móviles (o gamificación web), avisa al usuario: 'Si te vas ahora perderás tu racha de 5 días seguidos'.",
      "Ejemplo 3: En programas de fidelización (Puntos), muestra siempre que el usuario ya tiene puntos acumulados que 'perderá' si no los gasta pronto."
    ],
    whereToUse: "Onboarding multipaso, check-outs largos, programas de puntos/fidelidad, retención de suscriptores."
  });

  injectData("Efecto de escasez (Sesgo de atención)", {
    author: "Stephen Worchel (1975)",
    examples: [
      "Ejemplo 1: Booking.com: 'Solo quedan 2 habitaciones a este precio' o '3 personas están mirando este alojamiento ahora mismo'.",
      "Ejemplo 2: Ediciones limitadas o cursos que cierran puertas (Lanzamientos): 'Plazas limitadas a 50 alumnos. Cierra el domingo'.",
      "Ejemplo 3: Ofertas Flash: 'Descuento del 30% solo durante las próximas 4 horas'. La percepción de que desaparece fuerza la acción rápida."
    ],
    whereToUse: "E-commerce (fichas de producto), campañas de Email Marketing, Webinars, venta de entradas o reservas."
  });

  const rawSubcategories = codexData.children.flatMap(quadrant => 
    quadrant.children.map(subcat => ({
      name: subcat.name,
      biases: subcat.children.map(c => c.name)
    }))
  );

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

    // Etiquetas Intermedias (Subcategorías)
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

    // Bolita del sesgo final
    leafGroup.append("circle")
      .attr("fill", d => d.data.color)
      .attr("r", 8)
      .attr("stroke", "#0f172a") 
      .attr("stroke-width", 2);

    const isLeft = d => d.x >= Math.PI;

    const labelGroup = leafGroup.append("g")
      .attr("transform", d => isLeft(d) ? "rotate(180)" : null);

    const badgeWidth = 44; 
    const badgeHeight = 24;
    const gap = 15;

    // Cajita con el ID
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

    // Textos de los sesgos creciendo hacia afuera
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

    // Efecto Hover 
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

  }, []); // Montaje inicial

  return (
    <div className="relative w-full h-screen bg-[#0f172a] overflow-hidden font-sans" ref={containerRef}>
      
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
      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 z-40 bg-[#1e293b]/90 px-8 py-3 rounded-full shadow-lg pointer-events-none border border-slate-700/50 backdrop-blur-md">
        <h1 className="text-xl font-black text-slate-100 tracking-widest uppercase">Códice de Sesgos Cognitivos</h1>
      </div>

      {/* Controles Flotantes (+ / -) */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-40 bg-[#1e293b]/95 shadow-lg rounded-full px-4 py-2 flex items-center gap-4 text-sm text-slate-300 border border-slate-700/50 backdrop-blur-md">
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

      {/* Contenedor SVG principal */}
      <div className="w-full h-full cursor-move relative z-10">
        
        {/* Cerebro Central (Opacidad reducida al 15% para no interrumpir) */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 opacity-15">
          <Brain size={300} color="#64748b" strokeWidth={1} />
        </div>

        <svg 
          ref={svgRef} 
          className="w-full h-full relative z-10"
        ></svg>
      </div>

      {/* PANEL LATERAL DE DETALLES */}
      {selectedBias && (
        <div className="absolute top-0 right-0 h-full w-[400px] bg-[#1a202c] shadow-[rgba(0,0,0,0.5)_0px_0px_50px] z-50 transform transition-transform flex flex-col border-l border-slate-700/50">
          
          <div className="relative p-8 pb-6 border-b border-gray-700/50" style={{ borderTop: `6px solid ${selectedBias.color}` }}>
            <button 
              onClick={closePanel}
              className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>
            
            <div className="flex justify-between items-start mb-2 pr-8">
              <h2 className="text-2xl font-bold text-white uppercase tracking-wide leading-tight">
                {selectedBias.name}
              </h2>
              <span className="text-4xl font-black text-gray-600 opacity-50 ml-4 font-mono leading-none">
                {selectedBias.id}
              </span>
            </div>
            <p className="text-xs tracking-[0.2em] text-gray-400 uppercase font-semibold">
              {selectedBias.author}
            </p>
          </div>

          <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
            
            {/* Relacionados */}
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

            {/* Ejemplos de Uso */}
            <div className="mb-8">
              <h3 className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-4">
                Ejemplos de Uso en CRO
              </h3>
              <div className="space-y-4">
                {selectedBias.examples.map((example, idx) => {
                  const [title, ...rest] = example.split(":");
                  return (
                    <div key={idx} className="text-slate-300 text-sm leading-relaxed">
                      <strong className="text-white font-semibold">{title}:</strong> {rest.join(":")}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Dónde utilizarlo */}
            <div className="bg-[#2d3748] rounded-lg p-5 border border-slate-600/50 shadow-inner">
              <h3 className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-3">
                Dónde Utilizarlo
              </h3>
              <p className="text-slate-200 text-sm leading-relaxed font-medium">
                {selectedBias.whereToUse}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
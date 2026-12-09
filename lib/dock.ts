import { CONTACT, NAME } from "@/lib/config";
import { pick, type Locale } from "@/lib/i18n/config";

/** A discarded piece shown in the Trash window. */
export type TrashItem = {
  /** Funny file name shown under the thumbnail, e.g. "logo_v14_FINAL_final.png". */
  file: string;
  /** Path under /public (e.g. "/papelera/logo.jpg"). Falls back to a colored tile. */
  image?: string;
  /** Placeholder tile color while there is no image. */
  color: string;
  /** What it was. */
  what: string;
  /** What it taught you. */
  learned: string;
};

/** A featured piece shown as a captioned thumbnail. */
export type WorkThumb = {
  title: string;
  caption: string;
  /** Path under /public. Falls back to a colored tile. */
  image?: string;
  color: string;
};

export type WindowTab = {
  label: string;
  meta?: string;
  /** Photoshop: before/after comparison slider. Without images it shows colored tiles. */
  beforeAfter?: {
    before?: string;
    after?: string;
    beforeColor: string;
    afterColor: string;
  };
  /** Illustrator: toggle between the finished mark and its outline (paths and anchor points). */
  vector?: boolean;
  /** Captioned thumbnails of featured pieces. */
  works?: WorkThumb[];
  /** Big highlighted numbers, e.g. { value: "500+", label: "productos" }. */
  stats?: { value: string; label: string }[];
  /** CV-style entries: role, organization, period, bullet points and an optional line of tags (tools). */
  entries?: { title: string; org: string; period: string; points: string[]; tags?: string[] }[];
  /** Titled groups of short items (skills), laid out in columns when there is room. */
  groups?: { title: string; items: string[] }[];
  /** Small tags (tools), with an optional heading. */
  chipsTitle?: string;
  chips?: string[];
  /** Small humorous stat shown in a callout. */
  stat?: string;
  /**
   * Project links. An empty array renders the "coming soon" message;
   * add { label, href } entries once the projects are live.
   */
  links?: { label: string; href: string }[];
  linksTitle?: string;
  linksEmptyText?: string;
  /** Renders a Finder-style grid of discarded projects instead of text. */
  trash?: { items: TrashItem[]; emptyReply: string };
  /** Larger opening line shown above the paragraphs. */
  lead?: string;
  paragraphs?: string[];
  listTitle?: string;
  list?: string[];
  /** A file to download (the résumé PDF), drawn as a button under the paragraphs. */
  download?: { label: string; href: string };
  /** Shown as a mailto link with a copy button. */
  email?: string;
  /** Shown as a WhatsApp link with a copy button, under the email. */
  phone?: { label: string; href: string };
};

export type DockWindow = {
  title: string;
  tabs: WindowTab[];
};

export type DockItem = {
  id: string;
  label: string;
  /** Path under /public */
  icon: string;
  /** Items with the same group number sit together; a divider goes between groups. */
  group: number;
} & ({ href: string } | { window: DockWindow });

/**
 * The windows of the Apps desktop. Every text sits next to its English twin: tr(spanish, english).
 * (The "test text" ones are placeholders that will be replaced by the real texts.)
 */
export function getDockItems(lang: Locale): DockItem[] {
  const tr = (es: string, en: string) => pick(lang, es, en);

  return [
    {
      id: "claude",
      label: "Claude",
      icon: "/dock/Claude-ai-icon.svg.webp",
      group: 0,
      window: {
        title: "Claude",
        tabs: [
          {
            label: "Claude",
            lead: tr(
              "Uso Claude para resolver problemas y ahorrarle tiempo y dinero a mis clientes.",
              "I use Claude to solve problems and save my clients time and money.",
            ),
            paragraphs: [
              tr(
                "Con él convierto ideas en aplicativos que funcionan, automatizo lo repetitivo y entrego soluciones más rápido y a un menor costo.",
                "With it I turn ideas into apps that work, automate the repetitive and deliver solutions faster and at a lower cost.",
              ),
            ],
            listTitle: tr("Lo uso para:", "I use it to:"),
            list: [
              tr("Automatizar tareas repetitivas", "Automate repetitive tasks"),
              tr("Prototipar aplicativos con IA", "Prototype AI-powered apps"),
              tr("Resolver problemas de código y de diseño", "Solve code and design problems"),
            ],
            linksTitle: tr("Proyectos hechos con Claude:", "Projects made with Claude:"),
            linksEmptyText: tr(
              "Pronto estarán aquí los enlaces a los proyectos terminados.",
              "Links to the finished projects will be here soon.",
            ),
            // Add { label: "Nombre del proyecto", href: "https://..." } when each one is live.
            links: [],
          },
        ],
      },
    },
    {
      id: "photoshop",
      label: "Photoshop",
      icon: "/dock/photoshop.avif",
      group: 0,
      window: {
        title: "Photoshop",
        tabs: [
          {
            label: tr("Resumen", "Summary"),
            meta: "01",
            lead: tr(
              "Aquí dejo la realidad un poco mejor de lo que era.",
              "Here I leave reality a little better than it was.",
            ),
            paragraphs: [
              tr(
                "Dirección de arte con grano, luz y color: composiciones que parecen otro mundo, empaques que se antojan y piezas para redes hechas para detener el scroll.",
                "Art direction with grain, light and color: compositions that feel like another world, packaging you want to pick up and social pieces made to stop the scroll.",
              ),
            ],
            listTitle: tr("Lo uso para:", "I use it for:"),
            list: [
              tr("Retoque fotográfico", "Photo retouching"),
              tr("Composición de imágenes", "Image compositing"),
              "Mockups",
              tr("Piezas para redes", "Social media pieces"),
            ],
            stat: tr(
              "Capas en mi archivo más grande: 214. Con nombre: 3. (dato de prueba)",
              "Layers in my biggest file: 214. Named: 3. (test data)",
            ),
          },
          {
            label: tr("Antes / Después", "Before / After"),
            meta: "02",
            paragraphs: [
              tr(
                "Arrastra la línea para comparar: del boceto en grises a la pieza final.",
                "Drag the line to compare: from the grayscale sketch to the finished piece.",
              ),
            ],
            beforeAfter: {
              before: "/apps/photoshop/boceto.webp",
              after: "/apps/photoshop/composicion.webp",
              beforeColor: "#d4d4d2",
              afterColor: "#5b1a7a",
            },
          },
          {
            label: tr("Trabajos", "Work"),
            meta: "03",
            paragraphs: [
              tr(
                "Proyectos conceptuales, con marcas inventadas.",
                "Concept projects, with made-up brands.",
              ),
            ],
            works: [
              {
                title: tr("Composición surreal", "Surreal composite"),
                caption: tr(
                  "Concepto: un desierto bajo una esfera de cromo. Capas, luz y grano.",
                  "Concept: a desert under a chrome sphere. Layers, light and grain.",
                ),
                image: "/apps/photoshop/composicion.webp",
                color: "#43157a",
              },
              {
                title: tr("Mockup de empaque", "Packaging mockup"),
                caption: tr(
                  "Concepto: lata de cold brew «Sol Negro», aluminio mate con gotas de condensación.",
                  "Concept: «Sol Negro» cold brew can, matte aluminium with condensation droplets.",
                ),
                image: "/apps/photoshop/empaque-2.webp",
                color: "#d62d6f",
              },
              {
                title: tr("Pieza para redes", "Social media piece"),
                caption: tr(
                  "Concepto: campaña vertical «Acid Summer» en tres historias.",
                  "Concept: «Acid Summer» vertical campaign in three stories.",
                ),
                image: "/apps/photoshop/redes.webp",
                color: "#d9ff3f",
              },
            ],
          },
        ],
      },
    },
    {
      id: "illustrator",
      label: "Illustrator",
      icon: "/dock/illustrator.avif",
      group: 0,
      window: {
        title: "Illustrator",
        tabs: [
          {
            label: tr("Resumen", "Summary"),
            meta: "01",
            lead: tr(
              "Puntos de ancla suficientes para perder la paciencia.",
              "Enough anchor points to lose your patience.",
            ),
            paragraphs: [
              tr(
                "Marcas, íconos e ilustraciones con formas atrevidas y paletas que no piden permiso: sistemas gráficos pensados para escalar de un sticker a una fachada.",
                "Brands, icons and illustrations with bold shapes and palettes that don't ask for permission: graphic systems built to scale from a sticker to a storefront.",
              ),
            ],
            listTitle: tr("Lo uso para:", "I use it for:"),
            list: [
              tr("Logotipos", "Logos"),
              tr("Íconos", "Icons"),
              tr("Ilustración vectorial", "Vector illustration"),
              tr("Sistemas gráficos", "Graphic systems"),
            ],
            stat: tr(
              "Veces que usé Ctrl+Z en un solo logo: 1.204. (dato de prueba)",
              "Times I used Ctrl+Z on a single logo: 1,204. (test data)",
            ),
          },
          {
            label: tr("Trazado", "Outline"),
            meta: "02",
            paragraphs: [
              tr(
                "Alterna entre el diseño terminado y sus trazos: la marca de «Pulpa», un concepto de jugos.",
                "Switch between the finished design and its strokes: the mark for «Pulpa», a juice brand concept.",
              ),
            ],
            vector: true,
          },
          {
            label: tr("Trabajos", "Work"),
            meta: "03",
            paragraphs: [
              tr(
                "Proyectos conceptuales, con marcas inventadas.",
                "Concept projects, with made-up brands.",
              ),
            ],
            works: [
              {
                title: tr("Logotipo", "Logo"),
                caption: tr(
                  "Concepto: identidad de «Pulpa», jugos con carácter.",
                  "Concept: identity for «Pulpa», juices with character.",
                ),
                image: "/apps/illustrator/logotipo.webp",
                color: "#ff6a13",
              },
              {
                title: tr("Set de íconos", "Icon set"),
                caption: tr(
                  "Concepto: 12 íconos con trazo grueso y relleno desplazado.",
                  "Concept: 12 icons with a thick stroke and an offset fill.",
                ),
                image: "/apps/illustrator/iconos.webp",
                color: "#fff3dc",
              },
              {
                title: tr("Ilustración", "Illustration"),
                caption: tr(
                  "Concepto: «Siesta», vector plano de formas y color.",
                  "Concept: «Siesta», flat vector of shapes and color.",
                ),
                image: "/apps/illustrator/ilustracion.webp",
                color: "#f4e3c8",
              },
            ],
          },
        ],
      },
    },
    {
      id: "aviso",
      label: tr("Aviso", "Notice"),
      icon: "/dock/error.avif",
      group: 0,
      window: {
        title: tr("Aviso", "Notice"),
        tabs: [
          {
            label: tr("Aviso", "Notice"),
            lead: tr(
              "Atención: este portafolio puede provocar ganas de contratar a su autor.",
              "Warning: this portfolio may cause an urge to hire its author.",
            ),
            paragraphs: [
              tr(
                `Disponible para trabajo full-time en agencias digitales y de diseño. Si es trabajo remoto, mucho mejor. Desde ${CONTACT.city}.`,
                `Available for full-time work at digital and design agencies. If it is remote work, even better. From ${CONTACT.city}.`,
              ),
            ],
            listTitle: tr("Lo que hago:", "What I do:"),
            list: [
              tr("Diseño y desarrollo web", "Web design and development"),
              tr("Aplicativos con IA", "AI-powered apps"),
              tr("Edición de video vertical", "Vertical video editing"),
            ],
            email: CONTACT.email,
            phone: CONTACT.whatsapp,
          },
        ],
      },
    },
    {
      id: "cv",
      label: "CV",
      icon: "/dock/notas.avif",
      group: 1,
      window: {
        title: tr(`Información sobre: ${NAME.alias} (${NAME.full})`, `About: ${NAME.alias} (${NAME.full})`),
        tabs: [
          {
            label: tr("Sobre mí", "About me"),
            meta: "01",
            lead: tr(
              "Diseñador digital y multimedia · UX/UI · Diseño y desarrollo web con IA",
              "Digital and multimedia designer · UX/UI · Web design and development with AI",
            ),
            paragraphs: [
              tr(
                `Soy ${NAME.full} y trabajo con el nombre de ${NAME.alias}.`,
                `I am ${NAME.full} and I work under the name ${NAME.alias}.`,
              ),
              tr(
                "Más de 3 años de experiencia en diseño y desarrollo web, e-commerce y marketing digital. Llevo proyectos web de principio a fin, desde la investigación y la arquitectura de información hasta el desarrollo y la medición de resultados, e integro la IA en mi flujo de trabajo para optimizar procesos y acelerar entregas.",
                "Over 3 years of experience in web design and development, e-commerce and digital marketing. I take web projects from start to finish, from research and information architecture to development and measuring results, and I bring AI into my workflow to optimize processes and speed up delivery.",
              ),
            ],
            download: {
              label: tr("Descargar CV (PDF)", "Download CV (PDF, in Spanish)"),
              href: "/cv/CV_Felipe_Ariza.pdf",
            },
            stats: [
              { value: "3+", label: tr("años de experiencia", "years of experience") },
              { value: "20+", label: tr("proyectos entregados", "projects delivered") },
              { value: "4", label: tr("aplicativos desarrollados con IA", "apps built with AI") },
            ],
            listTitle: tr("Puedo hacer...", "I can do..."),
            list: [
              tr(
                "Sitios web y e-commerce (Shopify, WordPress, Squarespace)",
                "Websites and e-commerce (Shopify, WordPress, Squarespace)",
              ),
              tr("Diseño de interfaces UX/UI", "UX/UI interface design"),
              tr(
                "Aplicativos y desarrollo web con IA",
                "Apps and web development with AI",
              ),
              tr(
                "Email marketing y automatizaciones en Klaviyo",
                "Email marketing and automations in Klaviyo",
              ),
              tr(
                "Campañas en Meta Ads y edición de video",
                "Meta Ads campaigns and video editing",
              ),
            ],
            email: CONTACT.email,
            phone: CONTACT.whatsapp,
          },
          {
            label: tr("Experiencia", "Experience"),
            meta: "02",
            entries: [
              {
                title: tr("Diseñador y desarrollador web", "Web Designer and Developer"),
                org: "Free Spirit",
                period: tr("2026 – Presente", "2026 – Present"),
                points: [
                  tr(
                    "Diseño, desarrollo y administración de la tienda en Shopify: diseño UX/UI, landings, actualización de promociones y email marketing.",
                    "Design, development and management of the Shopify store: UX/UI design, landing pages, promotion updates and email marketing.",
                  ),
                  tr("Creación de productos con IA.", "Product creation with AI."),
                  tr("Automatización de procesos con IA.", "Process automation with AI."),
                  tr(
                    "Gestión de marketplaces: Falabella, Dafiti y Mercado Libre.",
                    "Marketplace management: Falabella, Dafiti and Mercado Libre.",
                  ),
                ],
                tags: [
                  "Shopify",
                  "UX/UI",
                  "Landings",
                  "Email marketing",
                  "Marketplaces",
                  tr("IA", "AI"),
                ],
              },
              {
                title: tr("Diseñador web y trafficker", "Web Designer and Paid Media Buyer"),
                org: "Visual Living",
                period: tr("2024 – Julio 2026", "2024 – July 2026"),
                points: [
                  tr(
                    "Diseño y desarrollo de sitios en Shopify enfocados en conversión para la marca y clientes de moda y restaurantes.",
                    "Design and development of conversion-focused Shopify sites for the brand and for fashion and restaurant clients.",
                  ),
                  tr(
                    "Planes de pauta, ejecución y optimización de campañas en Meta Ads, con informes de resultados.",
                    "Ad plans, execution and optimization of Meta Ads campaigns, with results reports.",
                  ),
                  tr(
                    "Producción y edición de contenido audiovisual para marcas.",
                    "Production and editing of audiovisual content for brands.",
                  ),
                ],
                tags: [
                  "Shopify",
                  "UX/UI",
                  "Meta Ads",
                  tr("Planes de pauta", "Ad plans"),
                  tr("Edición de video", "Video editing"),
                ],
              },
              {
                title: tr("Diseño web, e-commerce y marketing", "Web design, e-commerce and marketing"),
                org: "Freelance",
                period: tr("2023 – Presente", "2023 – Present"),
                points: [
                  tr(
                    "Sitios y e-commerce para El Departamento, Feria EVA, Mar de Palma y El Costurero de Meme. Más de 20 proyectos entregados.",
                    "Websites and e-commerce for El Departamento, Feria EVA, Mar de Palma and El Costurero de Meme. Over 20 projects delivered.",
                  ),
                  tr(
                    "Flujos de email marketing y automatizaciones en Klaviyo orientados a ventas.",
                    "Sales-focused email marketing flows and automations in Klaviyo.",
                  ),
                ],
                tags: [
                  "WordPress",
                  "Shopify",
                  "Squarespace",
                  "Klaviyo",
                  tr("Automatizaciones", "Automations"),
                ],
              },
              {
                title: tr("Diseñador en marketing", "Marketing Designer"),
                org: "Up Strategy",
                period: tr("2023 · 6 meses", "2023 · 6 months"),
                points: [
                  tr(
                    "Conceptualización de marca y creación de contenido gráfico, video y banners.",
                    "Brand conceptualization and creation of graphic content, video and banners.",
                  ),
                  tr("Diseño de interfaces web.", "Web interface design."),
                ],
                tags: [
                  "Branding",
                  tr("Diseño gráfico", "Graphic design"),
                  tr("Diseño de interfaces", "Interface design"),
                ],
              },
            ],
          },
          {
            label: tr("Proceso", "Process"),
            meta: "03",
            lead: tr(
              "Cómo construyo un sitio, de la idea al lanzamiento.",
              "How I build a site, from idea to launch.",
            ),
            entries: [
              {
                title: tr("Investigación", "Research"),
                org: tr("Negocio, usuarios y referentes.", "Business, users and references."),
                period: "01",
                points: [],
              },
              {
                title: tr("Arquitectura", "Architecture"),
                org: tr("Mapa del sitio y flujos.", "Site map and flows."),
                period: "02",
                points: [],
              },
              {
                title: tr("Diseño", "Design"),
                org: tr("Wireframes y UI en Figma.", "Wireframes and UI in Figma."),
                period: "03",
                points: [],
              },
              {
                title: tr("Desarrollo + IA", "Development + AI"),
                org: tr(
                  "Código a medida o Shopify / WordPress.",
                  "Custom code or Shopify / WordPress.",
                ),
                period: "04",
                points: [],
              },
              {
                title: tr("Testeo", "Testing"),
                org: tr(
                  "Usabilidad, mapas de calor y rendimiento.",
                  "Usability, heatmaps and performance.",
                ),
                period: "05",
                points: [],
              },
              {
                title: tr("Lanzamiento", "Launch"),
                org: tr("Publicación, medición y mejoras.", "Publishing, measuring and improvements."),
                period: "06",
                points: [],
              },
            ],
          },
          {
            label: "Apps",
            meta: "04",
            lead: tr("Aplicativos desarrollados con IA.", "Apps built with AI."),
            entries: [
              {
                title: "Free Spirit",
                org: tr("App de Shopify", "Shopify app"),
                period: "25 h",
                points: [
                  tr(
                    "Precios por ciudad en una sola tienda de Shopify.",
                    "City-based prices in a single Shopify store.",
                  ),
                ],
              },
              {
                title: "Tareas",
                org: tr("App interna", "Internal app"),
                period: "25 h",
                points: [
                  tr(
                    "Tareas semanales del equipo, alertas y asistente IA.",
                    "The team's weekly tasks, alerts and an AI assistant.",
                  ),
                ],
              },
              {
                title: "Cronogramas",
                org: tr("App interna", "Internal app"),
                period: "20 h",
                points: [
                  tr(
                    "Grilla de redes que el cliente aprueba por link.",
                    "Social media grid that the client approves through a link.",
                  ),
                ],
              },
              {
                title: "Macros",
                org: tr("PWA con IA", "PWA with AI"),
                period: "6 h",
                points: [
                  tr(
                    "Describes lo que comes y la IA calcula los macros.",
                    "You describe what you eat and the AI calculates the macros.",
                  ),
                ],
              },
            ],
          },
          {
            label: "Skills",
            meta: "05",
            groups: [
              {
                title: "UX/UI",
                items: [
                  tr("Flujos de usuario", "User flows"),
                  tr("Arquitectura web", "Web architecture"),
                  "Wireframes",
                  tr("Prototipado", "Prototyping"),
                  "Design systems",
                  "Mobile-first",
                ],
              },
              {
                title: tr("Desarrollo con IA", "Development with AI"),
                items: [
                  tr(
                    "Con Claude Code construyo sobre Next.js, React, TypeScript, Tailwind y Supabase.",
                    "With Claude Code I build on Next.js, React, TypeScript, Tailwind and Supabase.",
                  ),
                  tr("Gemini API para funciones de IA.", "Gemini API for AI features."),
                ],
              },
            ],
            chipsTitle: tr("Herramientas:", "Tools:"),
            chips: [
              "Figma",
              "Shopify",
              "WordPress",
              "Squarespace",
              "Klaviyo",
              "Meta Ads",
              "Maze",
              "Hotjar",
              "Photoshop",
              "Illustrator",
              "Vercel",
              "Next.js",
              "React",
              "TypeScript",
              "Tailwind",
              "Supabase",
              "Gemini API",
              "Claude Code",
              tr("Edición de video", "Video editing"),
            ],
          },
          {
            label: tr("Educación", "Education"),
            meta: "06",
            entries: [
              {
                title: tr(
                  "Pregrado en Diseño Digital y Multimedia",
                  "Bachelor's degree in Digital Design and Multimedia",
                ),
                org: "Universidad Colegio Mayor de Cundinamarca",
                period: "2019 – 2025",
                points: [],
              },
            ],
          },
          {
            label: tr("Intereses", "Interests"),
            meta: "∞",
            paragraphs: [
              tr("Lo que hago cuando no estoy diseñando:", "What I do when I'm not designing:"),
            ],
            list: [
              tr("Escribir poesía y cuentos", "Writing poetry and short stories"),
              tr("Hacer hiking", "Hiking"),
              tr("Ilustrar", "Illustrating"),
              tr("Cocinar", "Cooking"),
              "Cat lover",
            ],
          },
        ],
      },
    },
    {
      id: "instagram",
      label: "Instagram",
      icon: "/dock/instagram.avif",
      group: 2,
      href: "https://www.instagram.com/pipariza/",
    },
    {
      id: "correo",
      label: tr("Correo", "Mail"),
      icon: "/dock/mail.avif",
      group: 2,
      window: {
        title: tr("Correo", "Mail"),
        tabs: [
          {
            label: tr("Correo", "Mail"),
            paragraphs: [
              tr(
                "¿Tienes un proyecto, una oferta o solo quieres saludar? Escríbeme.",
                "Do you have a project, an offer, or do you just want to say hi? Write to me.",
              ),
            ],
            email: CONTACT.email,
            phone: CONTACT.whatsapp,
          },
        ],
      },
    },
    {
      id: "papelera",
      label: tr("Papelera", "Trash"),
      icon: "/dock/papelera.avif",
      group: 3,
      window: {
        title: tr("Papelera", "Trash"),
        tabs: [
          {
            label: tr("Papelera", "Trash"),
            trash: {
              emptyReply: tr(
                "No puedo: aquí viven mis mejores lecciones.",
                "I can't: my best lessons live here.",
              ),
              // Placeholder examples. To use a real image, drop it in /public/papelera
              // and set `image: "/papelera/archivo.jpg"` on the item.
              items: [
                {
                  file: "logo_v14_FINAL_final.png",
                  color: "#e7d9c4",
                  what: tr(
                    "Texto de prueba: un logotipo que pasó por 14 versiones y nunca se usó.",
                    "Test text: a logo that went through 14 versions and was never used.",
                  ),
                  learned: tr(
                    "Texto de prueba: con la versión 3 ya sabía la respuesta.",
                    "Test text: by version 3 I already knew the answer.",
                  ),
                },
                {
                  file: tr("propuesta_rechazada.jpg", "rejected_proposal.jpg"),
                  color: "#d9dde3",
                  what: tr(
                    "Texto de prueba: una propuesta de campaña que el cliente descartó en la primera reunión.",
                    "Test text: a campaign proposal the client rejected in the first meeting.",
                  ),
                  learned: tr(
                    "Texto de prueba: entender el problema antes de dibujar la solución.",
                    "Test text: understand the problem before drawing the solution.",
                  ),
                },
                {
                  file: tr("campana_que_nunca_salio.psd", "campaign_that_never_launched.psd"),
                  color: "#e6d3d3",
                  what: tr(
                    "Texto de prueba: una campaña terminada que jamás se publicó.",
                    "Test text: a finished campaign that was never published.",
                  ),
                  learned: tr(
                    "Texto de prueba: no todo lo bueno sale, y está bien.",
                    "Test text: not everything good gets out, and that's okay.",
                  ),
                },
                {
                  file: tr("web_sin_terminar.fig", "unfinished_site.fig"),
                  color: "#d6e2d8",
                  what: tr(
                    "Texto de prueba: un sitio web abandonado a la mitad del diseño.",
                    "Test text: a website abandoned halfway through the design.",
                  ),
                  learned: tr(
                    "Texto de prueba: acotar el alcance desde el día uno.",
                    "Test text: limit the scope from day one.",
                  ),
                },
                {
                  file: tr("rediseno_marca_v2.ai", "brand_redesign_v2.ai"),
                  color: "#e4dcc9",
                  what: tr(
                    "Texto de prueba: un rediseño de marca que se quedó en el cajón.",
                    "Test text: a brand redesign that stayed in the drawer.",
                  ),
                  learned: tr(
                    "Texto de prueba: me enamoré de la idea y no del problema.",
                    "Test text: I fell in love with the idea, not the problem.",
                  ),
                },
                {
                  file: "primer_reel_ever.mov",
                  color: "#dcd6e6",
                  what: tr(
                    "Texto de prueba: el primer video vertical que edité. No envejeció bien.",
                    "Test text: the first vertical video I edited. It didn't age well.",
                  ),
                  learned: tr(
                    "Texto de prueba: el ritmo del corte importa más que los efectos.",
                    "Test text: the rhythm of the cut matters more than the effects.",
                  ),
                },
              ],
            },
          },
        ],
      },
    },
  ];
}

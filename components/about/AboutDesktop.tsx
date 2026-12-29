"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  TrafficLights,
  WINDOW_FX,
  WINDOW_FX_REDUCED,
  useMacWindow,
} from "@/components/mac/window";
import { useLocale } from "@/components/LocaleProvider";
import { NAME } from "@/lib/config";
import { DesktopShortcut, DockTile, MiniDock } from "@/components/mac/dock";
import { wallpaperStyle } from "@/components/mac/wallpaper";

/*
 * About as a macOS desktop, like the rest of the site: a light wallpaper (the
 * same stack of radial glows as the Work projects), the site's own menu bar above
 * it and a Notes window with the text. "Saber más" opens the CV note of the Apps
 * page. The traffic lights work: close leaves the Notes icon on the desktop,
 * minimize sends the window to a small dock (the green one stays grey: a note
 * does not need to be enlarged).
 */

const STATS = [
  { value: "4+", es: "Años de experiencia", en: "Years of experience" },
  { value: "20+", es: "Proyectos entregados", en: "Projects delivered" },
  { value: "IA", es: "Foco en aplicativos", en: "Focus on apps" },
];

// Everything Pip does, in the order a project goes through it.
const AREAS = [
  {
    title: { es: "Estrategia e investigación", en: "Strategy and research" },
    text: {
      es: "Brief, investigación de usuarios y referentes, arquitectura de información y flujos antes de dibujar la primera pantalla.",
      en: "Brief, user and reference research, information architecture and flows before drawing the first screen.",
    },
  },
  {
    title: { es: "UX/UI", en: "UX/UI" },
    text: {
      es: "Wireframes, prototipos en Figma, design systems y diseño mobile-first, validados con pruebas de usabilidad (Maze) y mapas de calor (Hotjar).",
      en: "Wireframes, Figma prototypes, design systems and mobile-first design, validated with usability testing (Maze) and heatmaps (Hotjar).",
    },
  },
  {
    title: { es: "Diseño gráfico y branding", en: "Graphic design and branding" },
    text: {
      es: "Identidad de marca, piezas para redes y pauta, banners y edición de video, para que todo hable el mismo idioma.",
      en: "Brand identity, social and ad pieces, banners and video editing, so that everything speaks the same language.",
    },
  },
  {
    title: { es: "Desarrollo web y e-commerce", en: "Web development and e-commerce" },
    text: {
      es: "Tiendas en Shopify, sitios en WordPress y Squarespace, desarrollo a medida con Next.js y React, y gestión de marketplaces.",
      en: "Shopify stores, WordPress and Squarespace sites, custom development with Next.js and React, and marketplace management.",
    },
  },
  {
    title: { es: "Aplicativos con IA", en: "Apps with AI" },
    text: {
      es: "Apps que complementan el sitio o el negocio: herramientas internas, asistentes y automatizaciones con Claude Code, Supabase y APIs de IA.",
      en: "Apps that complement the site or the business: internal tools, assistants and automations with Claude Code, Supabase and AI APIs.",
    },
  },
  {
    title: { es: "Integraciones", en: "Integrations" },
    text: {
      es: "Conexión de APIs, CRM y servidores MCP para que las herramientas se hablen entre sí y haya menos trabajo manual.",
      en: "API, CRM and MCP server connections, so that tools talk to each other and there is less manual work.",
    },
  },
  {
    title: { es: "Email y pauta digital", en: "Email and digital advertising" },
    text: {
      es: "Flujos automatizados de email y SMS en Klaviyo, campañas en Meta Ads y medición de resultados para mejorar cada entrega.",
      en: "Automated email and SMS flows in Klaviyo, Meta Ads campaigns and results tracking to improve each delivery.",
    },
  },
  {
    title: { es: "Metodologías ágiles", en: "Agile ways of working" },
    text: {
      es: "Entregas cortas e iterativas, prioridades visibles y retroalimentación constante con el cliente.",
      en: "Short, iterative deliveries, visible priorities and constant feedback with the client.",
    },
  },
];

const TOOLS = [
  "Figma", "Photoshop", "Illustrator", "Shopify", "WordPress", "Squarespace",
  "Klaviyo", "Meta Ads", "Maze", "Hotjar", "ChatGPT", "Claude", "Claude Code",
  "Gemini API", "Next.js", "React", "TypeScript", "Tailwind", "Supabase", "Vercel",
];

const WALLPAPER_STYLE = wallpaperStyle(["#f3efe6", "#dcd6e6", "#9aa3c4"]);

export default function AboutDesktop() {
  const { lang, tr, href } = useLocale();
  const reduce = useReducedMotion();
  const deskRef = useRef<HTMLDivElement>(null);
  const shortcutRef = useRef<HTMLButtonElement>(null);
  const tileRef = useRef<HTMLButtonElement>(null);

  // A minimized window flies to the bottom middle of the screen, where the dock slides up.
  const {
    win,
    fx,
    ref: windowRef,
    close,
    minimize,
    open,
  } = useMacWindow(() => {
    const desk = deskRef.current?.getBoundingClientRect();
    if (!desk) return null;
    return { x: desk.left + desk.width / 2, y: Math.min(desk.bottom, window.innerHeight) - 48 };
  });

  // Keyboard users lose their place when the window disappears: hand the focus to what replaces it.
  useEffect(() => {
    if (win === "closed") shortcutRef.current?.focus({ preventScroll: true });
    if (win === "minimized") tileRef.current?.focus({ preventScroll: true });
  }, [win]);

  return (
    <div
      ref={deskRef}
      className="relative w-full overflow-hidden text-[#1d1d1f] lg:h-screen lg:min-h-[640px]"
      style={WALLPAPER_STYLE}
    >
      <div className="flex flex-col items-center px-3 pb-24 pt-[calc(34px+14px)] lg:absolute lg:inset-0 lg:justify-center lg:px-10 lg:pb-0 lg:pt-[34px]">
        {/* The slot keeps its size when the window is closed or minimized, so nothing shifts. */}
        <div className="relative flex min-h-[9rem] w-full items-center lg:min-h-[480px] lg:w-[min(840px,66vw)] 2xl:min-h-[560px] 2xl:w-[1000px]">
          <AnimatePresence initial={false} custom={fx}>
            {win === "open" && (
              <motion.div
                key="note"
                ref={windowRef}
                variants={reduce ? WINDOW_FX_REDUCED : WINDOW_FX}
                custom={fx}
                initial="hidden"
                animate="shown"
                exit="gone"
                className="flex w-full flex-col overflow-hidden rounded-[14px] lg:max-h-[calc(max(100vh,640px)-80px)] bg-white/70 shadow-[0_0_0_0.5px_rgba(0,0,0,0.2),0_40px_80px_-24px_rgba(30,40,40,0.5),0_12px_28px_-10px_rgba(30,40,40,0.3)] backdrop-blur-[40px] backdrop-saturate-[1.6]"
              >
                <div className="relative flex h-[52px] shrink-0 items-center border-b border-black/[0.12] bg-[#f3f1ee]/90 px-4">
                  <TrafficLights
                    fixedSize
                    canZoom={false}
                    onClose={close}
                    onMinimize={minimize}
                    onZoom={() => {}}
                  />
                  <p className="pointer-events-none absolute inset-x-0 text-center text-[13px] font-semibold text-black/60">
                    {tr("Notas", "Notes")}
                  </p>
                </div>

                <div
                  tabIndex={0}
                  role="region"
                  aria-label={tr("Sobre mí", "About")}
                  className="min-h-0 overflow-y-auto overscroll-contain px-6 py-9 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0a84ff] md:px-14 md:py-12"
                >
                  <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.08em] text-black/60">
                    {tr("Sobre mí", "About")}
                  </p>
                  <h1 className="mb-5 text-3xl font-medium leading-tight tracking-tight md:text-4xl">
                    {tr(
                      "Diseño y construyo experiencias digitales, del brief al lanzamiento, con IA en cada paso.",
                      "I design and build digital experiences, from brief to launch, with AI at every step.",
                    )}
                  </h1>
                  <p className="mb-4 text-[15px] leading-relaxed">
                    {tr(
                      "Me formé en Diseño Digital y Multimedia y llevo más de 4 años uniendo diseño, desarrollo y marketing. Entiendo el negocio, investigo a sus usuarios, diseño la experiencia, la construyo y mido cómo funciona. Uso Claude y ChatGPT para agilizar procesos y entregar más rápido, sin delegar el criterio.",
                      "I studied Digital Design and Multimedia and I have spent over 4 years bringing together design, development and marketing. I understand the business, research its users, design the experience, build it and measure how it works. I use Claude and ChatGPT to speed up processes and deliver faster, without handing over judgment.",
                    )}
                  </p>
                  <p className="mb-10 text-[13px] text-black/60">
                    {tr(
                      `${NAME.alias} es el nombre con el que trabajo. Mi nombre completo es ${NAME.full}.`,
                      `${NAME.alias} is the name I work under. My full name is ${NAME.full}.`,
                    )}
                  </p>

                  <div className="grid max-w-lg grid-cols-3 gap-3 min-[400px]:gap-6">
                    {STATS.map((stat) => (
                      <div key={stat.es}>
                        <p className="mb-2 text-3xl font-medium md:text-4xl">{stat.value}</p>
                        <p className="break-words text-[10px] uppercase leading-snug tracking-[0.03em] text-black/60 min-[400px]:text-xs min-[400px]:tracking-[0.05em]">
                          {stat[lang]}
                        </p>
                      </div>
                    ))}
                  </div>

                  <h2 className="mb-5 mt-12 border-t border-black/10 pt-8 text-xl font-semibold tracking-tight">
                    {tr("Lo que hago", "What I do")}
                  </h2>
                  <ul className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">
                    {AREAS.map((area) => (
                      <li key={area.title.es}>
                        <h3 className="mb-1 text-[15px] font-semibold">{area.title[lang]}</h3>
                        <p className="text-[13.5px] leading-relaxed text-black/70">{area.text[lang]}</p>
                      </li>
                    ))}
                  </ul>

                  <h2 className="mb-3 mt-10 text-[11px] font-semibold uppercase tracking-[0.08em] text-black/60">
                    {tr("Herramientas", "Tools")}
                  </h2>
                  <ul className="flex flex-wrap gap-2">
                    {TOOLS.map((tool) => (
                      <li key={tool} className="rounded-full border border-black/10 bg-white/60 px-3 py-1 text-[12px]">
                        {tool}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={href("/apps#cv")}
                    data-cursor-hover
                    className="mt-10 inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-[#1d1d1f] px-6 text-[14px] font-semibold text-white outline-none transition-opacity hover:opacity-85 focus-visible:ring-2 focus-visible:ring-[#0a84ff] focus-visible:ring-offset-2 md:h-10"
                  >
                    {tr("Saber más", "Learn more")} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <AnimatePresence initial={false}>
            {win === "closed" && (
              <DesktopShortcut key="shortcut" label={tr("Notas", "Notes")} aria={tr("Abrir Notas: Sobre mí", "Open Notes: About")} onOpen={open} buttonRef={shortcutRef}>
                <Image
                  src="/dock/notas.avif"
                  alt=""
                  width={152}
                  height={152}
                  className="h-full w-full object-contain drop-shadow-[0_8px_14px_rgba(30,40,40,0.35)]"
                />
              </DesktopShortcut>
            )}
          </AnimatePresence>
        </div>
      </div>

      <MiniDock tone="light" show={win === "minimized"}>
        <DockTile tone="light" title={tr("Notas: Sobre mí", "Notes: About")} onRestore={open} buttonRef={tileRef}>
          <span className="absolute inset-x-[12%] top-[36%] h-[8%] rounded-full bg-black/25" />
          <span className="absolute inset-x-[12%] top-[52%] h-[8%] rounded-full bg-black/15" />
          <span className="absolute left-[12%] top-[68%] h-[8%] w-[45%] rounded-full bg-black/15" />
        </DockTile>
      </MiniDock>
    </div>
  );
}

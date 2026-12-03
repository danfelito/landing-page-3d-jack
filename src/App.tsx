import { ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  Bot,
  Check,
  Cpu,
  Layers,
  LayoutDashboard,
  Lock,
  Mail,
  MessageCircle,
  MonitorSmartphone,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { motion } from 'framer-motion';
import AnalyticsControls from './AnalyticsControls';

type Category = 'inmobiliario' | 'agro' | 'empresas' | 'ia';

type Project = {
  slug: string;
  title: string;
  url?: string;
  platform: string;
  category: Category;
  description: string;
  images: string[];
  imageMode?: 'cover' | 'contain';
  imagePosition?: 'top' | 'center';
  badge?: string;
  isNew?: boolean;
};

const HERO_IMAGE = '/images/daniel-garbage-pail-honey-eyes.webp?v=1';
const HERO_IMAGE_XMAS = '/images/daniel-navidad-2026.webp?v=1';

/** Temporada navideña: del 1 de diciembre al 6 de enero. */
function isChristmasSeason(date = new Date()) {
  const month = date.getMonth();
  const day = date.getDate();
  return month === 11 || (month === 0 && day <= 6);
}

const whatsappUrl =
  'https://wa.me/522294648962?text=Hola%20Daniel%2C%20vi%20tu%20portafolio%20y%20quiero%20hablar%20sobre%20un%20proyecto.';
const emailUrl =
  'mailto:contacto@brasilbusiness.shop?subject=Contacto%20desde%20el%20portafolio%20de%20Daniel';

const categories: { id: Category | 'todos'; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'inmobiliario', label: 'Inmobiliario' },
  { id: 'agro', label: 'Agro' },
  { id: 'empresas', label: 'Empresas' },
  { id: 'ia', label: 'IA y herramientas' },
];

const projects: Project[] = [
  {
    slug: 'san-ecol',
    title: 'San & Ecol',
    url: 'https://san-ecol.sanecolveracruz.workers.dev/',
    platform: 'Cloudflare Workers',
    category: 'empresas',
    description:
      'Web corporativa de gestión circular de residuos, limpieza portuaria y servicios ambientales en Veracruz, con formulario conectado a su embudo de ventas.',
    images: ['/projects/san-ecol.webp?v=1'],
    imagePosition: 'top',
    isNew: true,
  },
  {
    slug: 'valoraia',
    title: 'ValoraIA',
    url: 'https://valoraia.circulointernacionalveracruz.org/',
    platform: 'Cloudflare · IA',
    category: 'inmobiliario',
    description:
      'Opinión de valor y renta de inmuebles con inteligencia artificial: expediente digital, comparables e informe PDF con la marca Círculo.',
    images: ['/projects/valoraia.webp?v=1'],
    imagePosition: 'top',
    isNew: true,
  },
  {
    slug: 'circulo-internacional',
    title: 'Círculo Internacional',
    url: 'https://circulointernacionalveracruz.org/',
    platform: 'Cloudflare Workers + D1',
    category: 'inmobiliario',
    description:
      'Portal inmobiliario con catálogo de propiedades y CRM propio: embudo de ventas, seguimiento de prospectos y módulo de marketing en redes.',
    images: ['/projects/circulo-internacional.webp?v=1'],
    imagePosition: 'top',
    isNew: true,
  },
  {
    slug: 'vivero-utica',
    title: 'Vivero Útica + Tangelo',
    platform: 'Modelo financiero · Dashboard',
    category: 'agro',
    description:
      'Vivero ornamental y tangelo en Útica, Colombia: modelo financiero de 3 escenarios a 60 meses. Aquí solo una muestra; los indicadores completos se comparten con inversionistas.',
    images: ['/projects/vivero-utica-muestra.webp?v=2'],
    imagePosition: 'top',
    isNew: true,
  },
  {
    slug: 'harbest',
    title: 'HarBest · Biosoluciones',
    url: 'https://harbestlanding.danfelavicas.workers.dev/#inicio',
    platform: 'Cloudflare Workers',
    category: 'agro',
    description: 'Landing y catálogo de bioinsumos postcosecha con modo día/noche, consulta técnica y cotizaciones con identidad propia.',
    images: ['/projects/harbest.webp?v=10'],
    imagePosition: 'top',
  },
  {
    slug: 'embriones-do-brasil',
    title: 'Embriones do Brasil',
    url: 'https://embriones-do-brasil.onrender.com/',
    platform: 'Render',
    category: 'agro',
    description: 'Portal ganadero para presentar embriones, cruzas, genética y novedades del proyecto.',
    images: ['/projects/embriones-do-brasil.webp?v=1'],
    imagePosition: 'top',
  },
  {
    slug: 'aloia',
    title: 'Aloia · Asistente IA',
    url: 'https://aloia.space-z.ai/',
    platform: 'Z.AI',
    category: 'ia',
    description: 'Asistente inteligente para la gestión y filtrado de llamadas.',
    images: ['/projects/aloia.webp?v=8'],
    imageMode: 'contain',
    imagePosition: 'center',
  },
  {
    slug: 'transcripcion-pdf',
    title: 'Transcripción a PDF',
    url: 'https://chat.z.ai/space/r115468vw860-art',
    platform: 'Z.AI',
    category: 'ia',
    description: 'Herramienta para limpiar transcripciones de YouTube y generar documentos PDF profesionales.',
    images: ['/projects/transcripcion-pdf.webp?v=8'],
    imagePosition: 'top',
  },
  {
    slug: 'firma-de-comisiones',
    title: 'Firma de Comisiones',
    url: 'https://firma-de-comisiones-1.onrender.com/',
    platform: 'Render',
    category: 'inmobiliario',
    description: 'Flujo digital para revisar, completar y firmar acuerdos de comisión.',
    images: ['/projects/firma-principal.webp?v=6', '/projects/firma-alt.webp?v=6'],
  },
  {
    slug: 'circulo-inmobiliario',
    title: 'Círculo Inmobiliario',
    url: 'https://circulo-inmobiliario.onrender.com/',
    platform: 'Render',
    category: 'inmobiliario',
    description: 'Asesoría inmobiliaria guiada para compra y renta de propiedades.',
    images: ['/projects/circulo-inmobiliario.webp?v=6'],
  },
  {
    slug: 'circulo-bienes-raices',
    title: 'Círculo Bienes Raíces',
    url: 'https://circulo-bienes-raices-1.onrender.com/',
    platform: 'Render',
    category: 'inmobiliario',
    description: 'Portal inmobiliario para explorar propiedades, servicios y oportunidades de inversión.',
    images: ['/projects/circulo-bienes-raices.webp?v=1'],
    imagePosition: 'top',
  },
  {
    slug: 'valupro',
    title: 'ValuPro',
    url: 'https://j1nke5shgru1.deploy.space.z.ai/',
    platform: 'Z.AI',
    category: 'inmobiliario',
    description: 'Cotizador profesional de avalúos con seguimiento de clientes y folios.',
    images: ['/projects/valupro.webp?v=6'],
  },
  {
    slug: 'new-holland',
    title: 'New Holland',
    url: 'https://spessotonewholland.space-z.ai/',
    platform: 'Z.AI',
    category: 'empresas',
    description: 'Catálogo digital de calzado de seguridad para la industria mexicana.',
    images: ['/projects/new-holland.webp?v=6'],
  },
  {
    slug: 'deantro',
    title: 'DeAntro',
    platform: 'App Android',
    category: 'ia',
    description: 'Aplicación móvil para encuentros cercanos mediante ubicación y Bluetooth.',
    images: ['/projects/deantro-01.webp?v=6', '/projects/deantro-02.webp?v=6'],
  },
];

const labItems = [
  {
    icon: LayoutDashboard,
    title: 'Control comercial',
    tag: 'Uso interno',
    text: 'Centro de operaciones que une prospectos, campañas de correo, respuestas y visitas web de todas las líneas de negocio.',
  },
  {
    icon: Workflow,
    title: 'Prospector de clientes',
    tag: 'En desarrollo',
    text: 'Sistema que localiza negocios en Google Maps y organiza el contacto para ofrecerles su nueva web.',
  },
  {
    icon: BarChart3,
    title: 'Campo de empaques',
    tag: 'Uso interno',
    text: 'Portal bilingüe de prospección postcosecha con rutas semanales y base de empacadoras.',
  },
  {
    icon: Sparkles,
    title: 'Halo',
    tag: 'Prototipo',
    text: 'Interfaz de alertas transparente tipo holograma para escritorio: mensajes y correos importantes sin distraer.',
  },
  {
    icon: MonitorSmartphone,
    title: 'App de mensajería',
    tag: 'En desarrollo',
    text: 'Chat para iOS y Android con llamadas, videollamadas y estados en video que llevan a landing pages verificadas.',
  },
  {
    icon: Bot,
    title: 'Buscador Urantia',
    tag: 'En desarrollo',
    text: 'App didáctica con buscador inteligente que responde con citas directas a cada pasaje del libro.',
  },
];

const services = [
  ['01', 'Diseño web', 'Sitios modernos, rápidos y enfocados en conversión, publicados en infraestructura global.'],
  ['02', 'CRM y embudos de venta', 'Prospectos, seguimiento y reportes en un panel propio, sin pagar licencias por usuario.'],
  ['03', 'Experiencias con IA', 'Valuaciones, asistentes y buscadores que trabajan con la información de tu negocio.'],
  ['04', 'Automatización', 'Flujos que ahorran horas: correos, campañas, cotizaciones y reportes automáticos.'],
  ['05', 'Dashboards y analítica', 'Indicadores claros para decidir con datos: ventas, visitas, márgenes y escenarios.'],
  ['06', 'Identidad visual', 'Logos, cotizaciones y piezas coherentes para una presencia clara y memorable.'],
];

const packages = [
  {
    name: 'Básico',
    tagline: 'Presencia profesional',
    features: ['Landing de una página', 'Botón directo a WhatsApp', 'Diseño adaptado a celular', 'Dominio y publicación'],
  },
  {
    name: 'Profesional',
    tagline: 'Para vender todos los días',
    features: ['Web de varias secciones', 'Formulario conectado a CRM', 'Medición de visitas', 'Textos optimizados para Google'],
    featured: true,
  },
  {
    name: 'Premium',
    tagline: 'Plataforma a la medida',
    features: ['Web + CRM con embudo propio', 'Panel de administración', 'Automatizaciones e IA', 'Acompañamiento mensual'],
  },
];

function FadeIn({
  children,
  delay = 0,
  y = 24,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, text, analytics }: { eyebrow: string; title: string; text?: string; analytics: string }) {
  return (
    <FadeIn className="mx-auto mb-14 max-w-6xl text-center">
      <p className="text-xs uppercase tracking-[.32em] text-ice/55">{eyebrow}</p>
      <h2 data-analytics-section={analytics} className="hero-heading mt-3 text-[clamp(2.6rem,8vw,7.5rem)] font-black uppercase leading-[.9]">
        {title}
      </h2>
      {text && <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ice/65 sm:text-lg">{text}</p>}
    </FadeIn>
  );
}

function ContactButton() {
  return (
    <a
      href={whatsappUrl}
      data-analytics-contact="whatsapp"
      target="_blank"
      rel="noreferrer"
      className="glow-button inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[.18em] text-white transition hover:scale-105 sm:px-8"
    >
      Contáctame <MessageCircle size={17} />
    </a>
  );
}

function Snow() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 46 }, (_, i) => ({
        left: (i * 37) % 100,
        size: 2 + ((i * 7) % 5),
        duration: 9 + ((i * 13) % 12),
        delay: -((i * 17) % 20),
        drift: ((i % 5) - 2) * 14,
        opacity: 0.25 + ((i * 11) % 50) / 100,
      })),
    [],
  );
  return (
    <div className="snow" aria-hidden="true">
      {flakes.map((f, i) => (
        <span
          key={i}
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            ['--drift' as string]: `${f.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

function HeroPortrait({ christmas }: { christmas: boolean }) {
  return (
    <img
      src={christmas ? HERO_IMAGE_XMAS : HERO_IMAGE}
      alt={christmas ? 'Caricatura 3D de Daniel sonriendo con gorro navideño' : 'Retrato 3D de Daniel con ojos café miel'}
      width={christmas ? 1114 : 1233}
      height={christmas ? 1320 : 1275}
      loading="eager"
      fetchPriority="high"
      decoding="async"
      referrerPolicy="no-referrer"
      className="hero-portrait visible block h-auto max-h-[60vh] w-auto max-w-full object-contain opacity-100 drop-shadow-[0_28px_44px_rgba(0,0,0,.38)] sm:max-h-[66vh] lg:max-h-[72vh]"
    />
  );
}

function HeroSection({ christmas }: { christmas: boolean }) {
  return (
    <section data-analytics-location="portada" className="relative isolate min-h-[780px] overflow-hidden bg-ink sm:min-h-[840px] lg:min-h-screen">
      <div className="hero-aura" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      {christmas && <Snow />}

      <nav className="relative z-40 mx-auto flex max-w-[1600px] items-center justify-center gap-x-5 gap-y-2 px-5 pt-6 text-[11px] font-medium uppercase tracking-[.14em] text-ice sm:justify-between sm:px-8 sm:text-sm md:px-10">
        <a href="#" className="hidden items-center gap-2 sm:inline-flex">
          <span className="brand-dot" /> Ávila Soluciones Digitales
        </a>
        <div className="glass flex flex-wrap justify-center gap-x-5 gap-y-1 rounded-full px-5 py-2.5">
          {[
            ['Proyectos', 'proyectos'],
            ['Servicios', 'servicios'],
            ['Paquetes', 'paquetes'],
            ['Contacto', 'contacto'],
          ].map(([text, id]) => (
            <a key={id} href={`#${id}`} className="transition hover:opacity-65">
              {text}
            </a>
          ))}
        </div>
      </nav>

      <div className="relative z-20 mx-auto mt-10 max-w-[1560px] px-4 text-center sm:mt-8 md:px-8 lg:mt-4">
        <FadeIn>
          <p className="mb-2 text-[clamp(.78rem,1.4vw,1.3rem)] font-medium uppercase tracking-[.34em] text-ice/75 sm:mb-1">
            {christmas ? 'Felices fiestas · soy' : 'Hola, soy'}
          </p>
          <h1 className="hero-heading mx-auto text-[clamp(4.6rem,14.2vw,13.6rem)] font-black uppercase leading-[.82] tracking-[-.06em]">
            Daniel
          </h1>
        </FadeIn>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-[96px] z-[15] mx-auto flex w-[min(80vw,560px)] justify-center sm:bottom-[60px] sm:w-[min(62vw,600px)] md:w-[min(48vw,640px)] lg:bottom-[26px] lg:w-[min(38vw,660px)]">
        <HeroPortrait christmas={christmas} />
      </div>

      <div className="absolute inset-x-0 bottom-0 z-30 mx-auto flex max-w-[1600px] items-end justify-between gap-3 px-5 pb-5 sm:px-8 sm:pb-8 md:px-10">
        <p className="max-w-[180px] text-[10px] font-light uppercase leading-snug tracking-[.08em] text-ice sm:max-w-[300px] sm:text-sm md:text-base">
          Webs, CRM, inteligencia artificial y automatización para negocios que quieren crecer.
        </p>
        <ContactButton />
      </div>
    </section>
  );
}

function StatsStrip() {
  const live = projects.filter((p) => p.url).length;
  const stats = [
    [`${projects.length + labItems.length}`, 'proyectos construidos'],
    [`${live}`, 'sitios publicados'],
    ['20+', 'años en ventas y mercado'],
    ['MX · CO', 'clientes y proyectos'],
  ];
  return (
    <section className="border-y border-white/10 bg-[#0f0f12]">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-5 py-10 text-center md:grid-cols-4">
        {stats.map(([value, label]) => (
          <div key={label}>
            <p className="hero-heading text-[clamp(2.2rem,5vw,3.6rem)] font-black leading-none">{value}</p>
            <p className="mt-2 text-[11px] uppercase tracking-[.2em] text-ice/55">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectVisual({ project, compact = false }: { project: Project; compact?: boolean }) {
  const [imageIndex, setImageIndex] = useState(0);
  const imageKey = project.images.join('|');

  useEffect(() => {
    setImageIndex(0);
    if (project.images.length < 2) return undefined;
    const interval = window.setInterval(() => {
      setImageIndex((index) => (index + 1) % project.images.length);
    }, compact ? 3400 : 4200);
    return () => window.clearInterval(interval);
  }, [compact, imageKey, project.images.length]);

  const fitClass = project.imageMode === 'contain' ? 'object-contain' : 'object-cover';
  const positionClass = project.imagePosition === 'center' ? 'object-center' : 'object-top';

  return (
    <div className="project-visual relative h-full w-full overflow-hidden bg-[#101216]">
      {project.images.map((src, index) => (
        <img
          key={src}
          src={src}
          alt={`Vista del proyecto ${project.title} ${index + 1}`}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full ${fitClass} ${positionClass} transition-all duration-700 group-hover:scale-[1.03] ${
            index === imageIndex ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
      {project.images.length > 1 && (
        <div className="absolute bottom-3 right-3 z-10 flex gap-1.5" aria-label={`Vista ${imageIndex + 1} de ${project.images.length}`}>
          {project.images.map((src, index) => (
            <span key={src} className={`h-1.5 rounded-full bg-white transition-all ${index === imageIndex ? 'w-5' : 'w-1.5 opacity-45'}`} />
          ))}
        </div>
      )}
    </div>
  );
}

function ProjectPreview({ project }: { project: Project }) {
  const className =
    'project-preview group relative h-[230px] w-[360px] shrink-0 overflow-hidden rounded-[28px] border border-white/15 bg-[#15151a] sm:h-[290px] sm:w-[470px]';
  const content = (
    <>
      <ProjectVisual project={project} compact />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-5 text-white">
        <div>
          <span className="text-[10px] uppercase tracking-[.25em] text-white/60">{project.platform}</span>
          <h3 className="mt-1 text-xl font-bold sm:text-2xl">{project.title}</h3>
        </div>
        {project.url && <ExternalLinkBadge />}
      </div>
      {project.isNew && <span className="new-pill absolute left-4 top-4">Nuevo</span>}
    </>
  );

  if (!project.url) return <article className={className}>{content}</article>;

  return (
    <a
      href={project.url}
      data-analytics-project={project.slug}
      target="_blank"
      rel="noreferrer"
      className={className}
      aria-label={`Abrir ${project.title}`}
    >
      {content}
    </a>
  );
}

function ExternalLinkBadge() {
  return (
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-ink transition group-hover:rotate-45">
      <ArrowUpRight size={19} />
    </span>
  );
}

function PublishedProjectsCarousel() {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);
  const repeated = useMemo(() => [...projects, ...projects], []);

  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      setOffset((window.innerHeight - rect.top) * 0.11);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section ref={ref} data-analytics-location="carrusel" className="overflow-hidden bg-ink py-20 sm:py-28">
      <SectionHeading
        eyebrow="Muestras reales publicadas"
        title="En línea"
        analytics="en-linea"
        text="Capturas reales de cada proyecto. Los que tienen flecha se abren en una pestaña nueva."
      />
      <div className="flex gap-4 pl-4 sm:gap-5" style={{ transform: `translate3d(${-260 + offset}px,0,0)`, willChange: 'transform' }}>
        {repeated.map((project, index) => (
          <ProjectPreview key={`${project.slug}-${index}`} project={project} />
        ))}
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="bg-ink px-6 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <FadeIn>
          <p className="text-xs uppercase tracking-[.32em] text-ice/55">Sobre mí</p>
          <h2 data-analytics-section="acerca-de" className="hero-heading mt-3 text-[clamp(2.6rem,6vw,5.2rem)] font-black uppercase leading-[.9]">
            Negocio primero, tecnología después
          </h2>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="text-[clamp(1rem,1.8vw,1.25rem)] leading-relaxed text-ice/80">
            Soy ingeniero agrónomo con más de 20 años en ventas y desarrollo de mercado. Esa experiencia es la base de lo que construyo hoy:
            webs, CRM, dashboards e inteligencia artificial pensados para vender más y trabajar menos.
          </p>
          <p className="mt-5 text-[clamp(1rem,1.8vw,1.25rem)] leading-relaxed text-ice/60">
            Desarrollo plataformas para inmobiliarias, agroindustria y empresas de servicios en México y Colombia, y las uso yo mismo en mis
            propios negocios antes de recomendarlas.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="servicios" className="rounded-t-[46px] bg-[#f4f6f8] px-5 py-24 text-ink md:px-10">
      <p className="text-center text-xs uppercase tracking-[.32em] text-ink/50">Qué hago</p>
      <h2 data-analytics-section="servicios" className="mb-16 mt-3 text-center text-[clamp(3.5rem,10vw,9rem)] font-black uppercase leading-none">
        Servicios
      </h2>
      <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map(([number, title, description], i) => (
          <FadeIn key={number} delay={i * 0.05}>
            <div className="service-card h-full rounded-[30px] bg-white p-8">
              <span className="text-5xl font-black leading-none text-ink/15">{number}</span>
              <h3 data-analytics-service={title} className="mt-6 text-2xl font-semibold uppercase">
                {title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink/60">{description}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const className = 'project-card group flex h-full flex-col overflow-hidden rounded-[30px] border border-white/12 bg-white/[.035]';
  const content = (
    <>
      <div className="relative aspect-[16/10] overflow-hidden bg-[#15151a]">
        <ProjectVisual project={project} />
        <div className="absolute left-4 top-4 flex gap-2">
          {project.isNew && <span className="new-pill">Nuevo</span>}
          {project.badge && (
            <span className="glass inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[.18em] text-white">
              <Lock size={11} /> {project.badge}
            </span>
          )}
        </div>
      </div>
      <div className="flex flex-1 items-start justify-between gap-5 p-6 text-ice">
        <div>
          <p className="text-[10px] uppercase tracking-[.24em] text-ice/50">{project.platform}</p>
          <h3 className="mt-1 text-xl font-bold uppercase sm:text-2xl">{project.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-ice/60">{project.description}</p>
        </div>
        {project.url && <ExternalLinkBadge />}
      </div>
    </>
  );

  if (!project.url) return <article className={className}>{content}</article>;

  return (
    <a href={project.url} data-analytics-project={project.slug} target="_blank" rel="noreferrer" className={className}>
      {content}
    </a>
  );
}

function ProjectsSection() {
  const [filter, setFilter] = useState<Category | 'todos'>('todos');
  const visible = filter === 'todos' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="proyectos" data-analytics-location="seleccion" className="bg-ink px-5 py-24 md:px-10">
      <SectionHeading eyebrow="Portafolio" title="Proyectos" analytics="proyectos" />
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setFilter(c.id)}
            className={`rounded-full border px-5 py-2 text-xs font-medium uppercase tracking-[.16em] transition ${
              filter === c.id ? 'border-white bg-white text-ink' : 'border-white/20 text-ice/75 hover:border-white/50'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
      <motion.div layout className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((project) => (
          <motion.div layout key={project.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

function LabSection() {
  return (
    <section id="laboratorio" className="bg-ink px-5 pb-24 md:px-10">
      <SectionHeading
        eyebrow="En construcción"
        title="Laboratorio"
        analytics="laboratorio"
        text="Herramientas internas y productos en desarrollo. Algunos son privados, pero puedo mostrártelos en una llamada."
      />
      <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {labItems.map(({ icon: Icon, title, tag, text }, i) => (
          <FadeIn key={title} delay={i * 0.05}>
            <div className="lab-card h-full rounded-[28px] p-7 text-ice">
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10">
                  <Icon size={22} />
                </span>
                <span className="text-[10px] uppercase tracking-[.2em] text-ice/50">{tag}</span>
              </div>
              <h3 className="mt-6 text-xl font-bold uppercase">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ice/60">{text}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function PackagesSection() {
  return (
    <section id="paquetes" data-analytics-location="paquetes" className="bg-[#0f0f12] px-5 py-24 md:px-10">
      <SectionHeading
        eyebrow="Para tu negocio"
        title="Paquetes"
        analytics="paquetes"
        text="Tres formas de empezar. Cada paquete se adapta al giro de tu empresa; cotízalo sin compromiso por WhatsApp."
      />
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
        {packages.map((pkg) => (
          <FadeIn key={pkg.name}>
            <div className={`package-card flex h-full flex-col rounded-[30px] p-8 text-ice ${pkg.featured ? 'featured' : ''}`}>
              {pkg.featured && <span className="new-pill mb-5 self-start">Más elegido</span>}
              <h3 className="text-3xl font-black uppercase">{pkg.name}</h3>
              <p className="mt-1 text-sm text-ice/60">{pkg.tagline}</p>
              <ul className="mt-7 flex-1 space-y-3">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-ice/85">
                    <Check size={17} className="mt-0.5 shrink-0 text-[#9be15d]" /> {f}
                  </li>
                ))}
              </ul>
              <a
                href={`https://wa.me/522294648962?text=${encodeURIComponent(`Hola Daniel, me interesa el paquete ${pkg.name} para mi negocio.`)}`}
                data-analytics-contact="whatsapp"
                target="_blank"
                rel="noreferrer"
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[.16em] transition hover:scale-[1.03] ${
                  pkg.featured ? 'glow-button text-white' : 'border border-white/25 hover:bg-white/10'
                }`}
              >
                Cotizar <MessageCircle size={16} />
              </a>
            </div>
          </FadeIn>
        ))}
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-wrap justify-center gap-x-8 gap-y-3 text-xs uppercase tracking-[.16em] text-ice/45">
        <span className="inline-flex items-center gap-2"><Cpu size={15} /> Hosting global incluido</span>
        <span className="inline-flex items-center gap-2"><Layers size={15} /> Tu código es tuyo</span>
        <span className="inline-flex items-center gap-2"><BarChart3 size={15} /> Medición de resultados</span>
      </div>
    </section>
  );
}

function ContactSection({ christmas }: { christmas: boolean }) {
  return (
    <section id="contacto" data-analytics-location="contacto" className="relative overflow-hidden bg-ink px-6 py-28 text-center text-ice">
      <div className="contact-glow" aria-hidden="true" />
      <h2 data-analytics-section="contacto" className="hero-heading relative text-[clamp(3rem,9vw,8rem)] font-black uppercase">
        Hablemos
      </h2>
      <p className="relative mx-auto mt-5 max-w-xl text-lg text-ice/70">
        {christmas
          ? 'Empieza el próximo año con tu proyecto en línea. Agenda una llamada y te muestro cómo se vería.'
          : 'Disponible para proyectos de diseño web, CRM, automatización e inteligencia artificial.'}
      </p>
      <div className="relative mt-9 flex flex-wrap justify-center gap-4">
        <a
          href={whatsappUrl}
          data-analytics-contact="whatsapp"
          target="_blank"
          rel="noreferrer"
          className="glow-button inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-medium text-white transition hover:scale-105"
        >
          <MessageCircle size={19} /> WhatsApp
        </a>
        <a
          href={emailUrl}
          data-analytics-contact="email"
          className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 transition hover:bg-white/10"
        >
          <Mail size={19} /> contacto@brasilbusiness.shop
        </a>
      </div>
    </section>
  );
}

export default function App() {
  const christmas = useMemo(() => {
    const forced = new URLSearchParams(window.location.search).get('temporada');
    if (forced === 'navidad') return true;
    if (forced === 'normal') return false;
    return isChristmasSeason();
  }, []);

  return (
    <main className={`overflow-x-clip bg-ink font-sans ${christmas ? 'is-christmas' : ''}`}>
      <HeroSection christmas={christmas} />
      <StatsStrip />
      <PublishedProjectsCarousel />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <LabSection />
      <PackagesSection />
      <ContactSection christmas={christmas} />
      <AnalyticsControls />
    </main>
  );
}

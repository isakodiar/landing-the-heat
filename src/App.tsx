import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Camera,
  Check,
  Clapperboard,
  Layers,
  MapPin,
  Menu,
  MessageCircle,
  Palette,
  Play,
  Search,
  Shapes,
  Shirt,
  Target,
  TrendingUp,
  X,
} from "lucide-react";

type Project = {
  title: string;
  discipline: string;
  service: string;
  video: string;
  preview: string;
  poster: string;
  offset: string;
};

const projects: Project[] = [
  {
    title: "Parkour EVO",
    discipline: "Parkour · Academia",
    service: "Producción audiovisual",
    video: "https://res.cloudinary.com/jfum298a/video/upload/q_auto,w_720/v1794329742/the-heat-landing/parkour-evo.mp4",
    preview: "https://res.cloudinary.com/jfum298a/video/upload/du_8,q_auto,so_4,w_480/v1794329742/the-heat-landing/parkour-evo.mp4",
    poster: "https://res.cloudinary.com/jfum298a/video/upload/so_6,w_900,f_jpg/v1794329742/the-heat-landing/parkour-evo.jpg",
    offset: "01",
  },
  {
    title: "The Fit Pulse Studio",
    discipline: "Fitness · Estudio",
    service: "Contenido para redes",
    video: "https://res.cloudinary.com/jfum298a/video/upload/q_auto,w_720/v1794329750/the-heat-landing/pilates-mat.mp4",
    preview: "https://res.cloudinary.com/jfum298a/video/upload/du_8,q_auto,so_15,w_480/v1794329750/the-heat-landing/pilates-mat.mp4",
    poster: "https://res.cloudinary.com/jfum298a/video/upload/so_42,w_900,f_jpg/v1794329750/the-heat-landing/pilates-mat.jpg",
    offset: "02",
  },
  {
    title: "Yoga Sabinal",
    discipline: "Yoga · Comunidad",
    service: "Cobertura audiovisual",
    video: "https://res.cloudinary.com/jfum298a/video/upload/q_auto,w_720/v1794329756/the-heat-landing/yoga-sabinal.mp4",
    preview: "https://res.cloudinary.com/jfum298a/video/upload/du_8,q_auto,so_8,w_480/v1794329756/the-heat-landing/yoga-sabinal.mp4",
    poster: "https://res.cloudinary.com/jfum298a/video/upload/so_30,w_900,f_jpg/v1794329756/the-heat-landing/yoga-sabinal.jpg",
    offset: "03",
  },
  {
    title: "Academia de Box",
    discipline: "Box · Entrenamiento",
    service: "Producción audiovisual",
    video: "https://res.cloudinary.com/jfum298a/video/upload/q_auto,w_720/v1794329762/the-heat-landing/academia-box.mp4",
    preview: "https://res.cloudinary.com/jfum298a/video/upload/du_8,q_auto,so_6,w_480/v1794329762/the-heat-landing/academia-box.mp4",
    poster: "https://res.cloudinary.com/jfum298a/video/upload/so_12,w_900,f_jpg/v1794329762/the-heat-landing/academia-box.jpg",
    offset: "04",
  },
];

const services = [
  { number: "01", title: "Branding", items: ["Estrategia y posicionamiento", "Identidad visual"], icon: Palette, accent: "pink" },
  { number: "02", title: "Gestión de redes", items: ["Estrategia de contenido", "Publicaciones y campañas"], icon: Layers, accent: "teal" },
  { number: "03", title: "Producción audiovisual", items: ["Reels, fotografía y video", "Edición para redes"], icon: Camera, accent: "white" },
  { number: "04", title: "Merch", items: ["Productos de marca", "Diseño y producción"], icon: Shirt, accent: "teal" },
  { number: "05", title: "Diseño integral interdisciplinario", items: ["Experiencias y aplicaciones", "Soluciones entre disciplinas"], icon: Shapes, accent: "pink" },
];

const process = [
  { number: "01", title: "Investigamos", description: "Tu negocio y audiencia.", icon: Search },
  { number: "02", title: "Definimos", description: "La estrategia y dirección.", icon: Target },
  { number: "03", title: "Creamos", description: "Contenido, diseño y campañas.", icon: Clapperboard },
  { number: "04", title: "Optimizamos", description: "Lo que funciona.", icon: TrendingUp },
];

function ProjectCard({ project }: { project: Project }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Muted previews start automatically when actually visible; offscreen clips are paused.
    // This keeps the landing responsive without downloading four full productions at once.
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let isVisible = false;
    const syncPlayback = () => {
      if (isVisible && !document.hidden) {
        // iOS Safari is more reliable when the muted/inline state is explicit
        // before requesting playback. Metadata is preloaded in the element below.
        video.muted = true;
        video.defaultMuted = true;
        video.playsInline = true;
        void video.play().catch(() => {
          // Keep the poster visible and preserve the full-video link if autoplay is blocked.
        });
      } else {
        video.pause();
      }
    };

    if (!("IntersectionObserver" in window)) {
      isVisible = true;
      syncPlayback();
      document.addEventListener("visibilitychange", syncPlayback);
      return () => {
        document.removeEventListener("visibilitychange", syncPlayback);
        video.pause();
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        syncPlayback();
      },
      { threshold: 0.12, rootMargin: "80px 0px" },
    );
    observer.observe(video);
    document.addEventListener("visibilitychange", syncPlayback);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, []);

  return (
    <article className="project-card">
      <div className="project-media">
        <video
          ref={videoRef}
          className="project-video project-preview"
          muted
          playsInline
          loop
          preload="metadata"
          poster={project.poster}
          aria-label={`Vista previa en movimiento de ${project.title}, sin sonido`}
        >
          <source src={project.preview} type="video/mp4" />
        </video>
        <a
          className="project-watch"
          href={project.video}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ver video completo de ${project.title} en una nueva pestaña`}
        >
          <Play size={14} fill="currentColor" /> VER VIDEO COMPLETO <ArrowUpRight size={14} />
        </a>
        <span className="project-index">{project.offset}</span>
      </div>
      <div className="project-meta">
        <div>
          <p className="project-discipline">{project.discipline}</p>
          <h3>{project.title}</h3>
        </div>
        <span className="project-service">{project.service}</span>
      </div>
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  // WhatsApp comercial confirmado: +52 449 468 5875.
  // Es un número de contacto público. Se puede cambiar desde la variable del hosting.
  const rawWhatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.replace(/\D/g, "") || "524494685875";
  const whatsappNumber = /^\d{10,15}$/.test(rawWhatsappNumber) ? rawWhatsappNumber : "";
  const quickMessage = "Hola, THE HEAT. Quiero conocer cómo podemos mejorar la comunicación de mi estudio fitness y generar más consultas. ¿Podemos platicar?";
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(quickMessage)}`
    : "#contacto";

  const closeMenu = () => setMenuOpen(false);

  // Automatic carousel movement while the gallery is visible. Pauses for interaction,
  // background tabs, and visitors who request reduced motion.
  useEffect(() => {
    const track = carouselRef.current;
    if (!track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let isOnScreen = false;
    const observer = new IntersectionObserver(
      ([entry]) => { isOnScreen = entry.isIntersecting; },
      { threshold: 0.16 },
    );
    observer.observe(track);

    const interval = window.setInterval(() => {
      if (!isOnScreen || document.hidden || carouselPaused) return;
      const card = track.querySelector<HTMLElement>(".project-card");
      if (!card) return;
      const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 18;
      const step = card.getBoundingClientRect().width + gap;
      const max = track.scrollWidth - track.clientWidth;
      if (max <= 5) return;
      if (track.scrollLeft >= max - 5) {
        track.scrollTo({ left: 0, behavior: "auto" });
      } else {
        track.scrollBy({ left: Math.min(step, max - track.scrollLeft), behavior: "smooth" });
      }
    }, 5200);

    return () => {
      observer.disconnect();
      window.clearInterval(interval);
    };
  }, [carouselPaused]);

  // Reveal the sections only when they enter the viewport.
  // Content remains fully visible for browsers without IntersectionObserver.
  useEffect(() => {
    if (!("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section:not(.hero-section)"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -35px 0px" },
    );
    sections.forEach((section) => {
      section.classList.add("section-reveal");
      observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);


  function handleCarouselScroll() {
    const track = carouselRef.current;
    const firstCard = track?.querySelector<HTMLElement>(".project-card");
    if (!track || !firstCard) return;
    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 18;
    const step = firstCard.getBoundingClientRect().width + gap;
    if (!step) return;
    const atEnd = track.scrollWidth - track.clientWidth - track.scrollLeft <= 5;
    setCarouselIndex(atEnd ? projects.length - 1 : Math.max(0, Math.min(projects.length - 1, Math.round(track.scrollLeft / step))));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!whatsappNumber) {
      setFormStatus("El enlace de WhatsApp aún no está configurado. THE HEAT debe agregar su número comercial para activar este botón.");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const message = [
      "Hola, THE HEAT. Me interesa conocer sus servicios para mi estudio fitness.",
      `Nombre: ${formData.get("name") || ""}`,
      `Estudio / marca: ${formData.get("studio") || ""}`,
      `Servicio de interés: ${formData.get("service") || ""}`,
      `Lo que quiero mejorar: ${formData.get("message") || "Por definir"}`,
    ].join("\n");

    // Navegación directa por acción del usuario: evita bloqueos de ventanas emergentes.
    // El mensaje no se envía automáticamente; la persona confirma el envío en WhatsApp.
    window.location.assign(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`);
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand-lockup" href="#inicio" aria-label="THE HEAT, inicio" onClick={closeMenu}>
          <img src="/the-heat-signature-pink.svg" alt="THE HEAT" />
        </a>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Navegación principal">
          <a href="#proyectos" onClick={closeMenu}>Proyectos</a>
          <a href="#servicios" onClick={closeMenu}>Servicios</a>
          <a href="#proceso" onClick={closeMenu}>Proceso</a>
          <a href="#contacto" onClick={closeMenu}>Contacto</a>
          <a className="nav-cta" href={whatsappHref} target={whatsappNumber ? "_blank" : undefined} rel={whatsappNumber ? "noopener noreferrer" : undefined} onClick={closeMenu}>
            Hablemos por WhatsApp <MessageCircle size={16} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero-section hero-v2 hero-v3" id="inicio">
          <div className="hero-video-stage hero-photo-stage" aria-hidden="true">
            <img
              className="hero-background-photo"
              src="https://res.cloudinary.com/jfum298a/image/upload/c_limit,w_1600/f_auto/q_auto/v1794356523/para-quien-galli.png"
              alt=""
            />
          </div>
          <div className="hero-film-overlay" aria-hidden="true" />
          <div className="hero-topline">
            <span>THE HEAT / CREATIVE STUDIO</span>
            <span className="hero-topline-right"><span className="live-dot" /> AGUASCALIENTES · MÉXICO</span>
          </div>
          <div className="hero-content">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> PARA ESTUDIOS QUE QUIEREN CRECER</p>
              <h1>TU ESTUDIO<br /><span className="hero-title-accent">PUEDE VENDER MÁS.</span></h1>
              <p className="hero-description">Estrategia, diseño y contenido para generar más consultas.</p>
              <div className="hero-actions"><a className="button button-ghost" href="#proyectos">Mira nuestro trabajo <ArrowDown size={16} /></a></div>
              <div className="hero-footnote"><span>ESTRATEGIA + CREATIVIDAD</span><span>EN MOVIMIENTO.</span></div>
            </div>

            <form className="contact-form hero-lead-form" onSubmit={handleSubmit} aria-label="Contacto rápido por WhatsApp">
              <div className="hero-form-overline"><span className="live-dot" /> SIN COMPROMISO / POR WHATSAPP</div>
              <h2>HABLEMOS DE<br /><span>TU ESTUDIO.</span></h2>
              <p className="hero-form-intro">Dos datos y empezamos.</p>
              <label><span>Tu nombre *</span><input name="name" type="text" placeholder="¿Cómo te llamas?" autoComplete="name" required /></label>
              <label><span>Tu estudio *</span><input name="studio" type="text" placeholder="Nombre de tu marca" autoComplete="organization" required /></label>
              <button className="button button-primary hero-form-submit" type="submit">Continuar en WhatsApp <MessageCircle size={17} /></button>
              <p className="hero-form-privacy">Tú confirmas el envío desde WhatsApp.</p>
              {!whatsappNumber && <p className="form-status" role="status">Contacto temporalmente no disponible.</p>}
              {formStatus && <p className="form-status" role="status">{formStatus}</p>}
            </form>
          </div>
          <div className="hero-bottomline">
            <span>ESTRATEGIA</span><span>BRANDING</span><span>CONTENIDO</span>
            <a className="scroll-cue" href="#idea">DESCUBRE MÁS <ArrowDown size={14} /></a>
          </div>
        </section>

        <section className="proof-strip" aria-label="Proyectos reales del portafolio">
          <span className="proof-label">PORTAFOLIO REAL / THE HEAT</span>
          <div className="proof-names">{projects.map((project) => <a href="#proyectos" key={project.offset}>{project.title}</a>)}</div>
        </section>

        <section className="manifesto-section section-pad" id="idea">
          <div className="section-kicker dark-kicker"><span>01</span><span>EL PROBLEMA</span><span className="kicker-rule" /></div>
          <div className="manifesto-layout">
            <div className="manifesto-heading"><h2>¿POR QUÉ TU ESTUDIO<br /><span>NO VENDE MÁS?</span></h2></div>
            <div className="manifesto-copy">
              <p className="manifesto-lead">Publicar no basta. Necesitas dirección.</p>
              <a className="text-link" href="#contacto">Hablemos de tu estudio <ArrowUpRight size={17}/></a>
            </div>
          </div>
          <div className="pain-grid">
            <article className="pain-card"><span>01 / ATRACCIÓN</span><h3>PUBLICAS, PERO NO<br />TE ESCRIBEN.</h3></article>
            <article className="pain-card pain-card-featured"><span>02 / DIFERENCIACIÓN</span><h3>ERES DIFERENTE,<br />PERO NO SE NOTA.</h3></article>
            <article className="pain-card"><span>03 / CONSTANCIA</span><h3>NO TE ALCANZA<br />EL TIEMPO.</h3></article>
          </div>
        </section>

        <section className="work-section section-pad" id="proyectos">
          <div className="section-kicker dark-kicker"><span>02</span><span>TRABAJO EN MOVIMIENTO</span><span className="kicker-rule"/><span className="kicker-side">PIEZAS REALES / THE HEAT</span></div>
          <div className="work-heading"><h2>EL TRABAJO<br /><span>HABLA.</span></h2></div>
          <div className="projects-carousel" aria-label="Carrusel de proyectos reales de THE HEAT" onMouseEnter={() => setCarouselPaused(true)} onMouseLeave={() => setCarouselPaused(false)} onFocusCapture={() => setCarouselPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setCarouselPaused(false); }} onTouchStart={() => setCarouselPaused(true)} onTouchEnd={() => setCarouselPaused(false)}>
            <div className="projects-grid" ref={carouselRef} onScroll={handleCarouselScroll} role="region" aria-roledescription="carrusel" aria-label="Videos en reproducción automática sin sonido; desliza horizontalmente para ver más">
              {projects.map((project) => <ProjectCard key={project.offset} project={project} />)}
            </div>
            <div className="carousel-toolbar">
              <div className="carousel-position" aria-live="off"><strong>{String(carouselIndex + 1).padStart(2, "0")}</strong><span> / {String(projects.length).padStart(2, "0")}</span></div>
              <span className="carousel-swipe-hint">DESLIZA PARA EXPLORAR · SIN AUDIO</span>
            </div>
          </div>
          <div className="work-bottom"><span>PROYECTOS REALIZADOS / PRODUCCIÓN AUDIOVISUAL</span><a className="text-link" href="#contacto">Quiero trabajar con ustedes <ArrowUpRight size={17}/></a></div>
        </section>

        <section className="services-section section-pad" id="servicios">
          <div className="section-kicker light-kicker"><span>03</span><span>LO QUE HACEMOS</span><span className="kicker-rule"/><span className="kicker-side">UNA MISMA DIRECCIÓN / CINCO DISCIPLINAS</span></div>
          <div className="services-intro"><h2>LO QUE TU MARCA<br /><span>NECESITA.</span></h2></div>
          <div className="services-grid">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article className={"service-card service-" + service.accent} key={service.number}>
                  <div className="service-card-top"><span>{service.number} / SERVICIO</span><Icon size={24} strokeWidth={1.5} /></div>
                  <div className="service-card-content">
                    <h3>{service.title}</h3>
                    <ul>{service.items.map((item) => <li key={item}><Check size={14}/>{item}</li>)}</ul>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="services-bottom-cta"><a className="text-link light-link" href="#contacto">Cuéntanos qué necesitas <ArrowUpRight size={17}/></a></div>
        </section>

        <section className="process-section section-pad" id="proceso">
          <div className="section-kicker dark-kicker"><span>04</span><span>EL PROCESO</span><span className="kicker-rule"/></div>
          <div className="process-heading"><h2>DE LA IDEA<br /><span>A LA ACCIÓN.</span></h2></div>
          <div className="process-grid">
            {process.map((step) => {
              const Icon = step.icon;
              return (
                <article className="process-step" key={step.number}>
                  <div className="process-step-top"><span>{step.number}</span><Icon size={23} strokeWidth={1.5} /></div>
                  <h3>{step.title}</h3><p>{step.description}</p><span className="process-step-line"/>
                </article>
              );
            })}
          </div>
        </section>

        <section className="contact-section section-pad" id="contacto">
          <div className="contact-intro">
            <div className="section-kicker dark-kicker"><span>05</span><span>EL SIGUIENTE MOVIMIENTO / HABLEMOS</span><span className="kicker-rule"/></div>
            <p className="contact-pretitle">TU ESTUDIO YA TIENE POTENCIAL.</p>
            <h2>HAGAMOS QUE<br /><span>SE NOTE.</span></h2>
            <p>Envíanos tus datos y empecemos a hablar de tu próximo proyecto.</p>
            <div className="contact-location"><MapPin size={17}/><span>Aguascalientes, México</span></div>
            <a className="contact-booking" href={whatsappHref} target={whatsappNumber ? "_blank" : undefined} rel={whatsappNumber ? "noopener noreferrer" : undefined}>O escríbenos directo por WhatsApp <MessageCircle size={15}/></a>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-heading"><span>MENSAJE / WHATSAPP</span><span>TÚ CONFIRMAS EL ENVÍO</span></div>
            <div className="form-row">
              <label><span>Tu nombre *</span><input name="name" type="text" autoComplete="name" placeholder="¿Cómo te llamas?" required/></label>
              <label><span>Tu estudio *</span><input name="studio" type="text" autoComplete="organization" placeholder="Nombre de tu marca" required/></label>
            </div>
            <label><span>¿Qué necesitas trabajar?</span>
              <select name="service" defaultValue="">
                <option value="">Elige una opción (opcional)</option>
                <option value="Branding">Branding</option>
                <option value="Gestión de redes sociales">Gestión de redes sociales</option>
                <option value="Producción audiovisual">Producción audiovisual</option>
                <option value="Merch">Merch</option>
                <option value="Diseño integral interdisciplinario">Diseño integral interdisciplinario</option>
                <option value="Solución integral">Una solución integral</option>
                <option value="Aún no lo tengo claro">Necesito orientación</option>
              </select>
            </label>
            <div className="form-footer">
              <p>Revisarás el mensaje antes de enviarlo. Tus datos no se envían automáticamente.</p>
              <button className="button button-dark" type="submit">Continuar en WhatsApp <MessageCircle size={17}/></button>
            </div>
            {!whatsappNumber && <p className="form-status" role="status">Contacto por WhatsApp pendiente de activación.</p>}
            {formStatus && <p className="form-status" role="status">{formStatus}</p>}
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#inicio" aria-label="Volver al inicio"><img src="/the-heat-signature-dark.svg" alt="THE HEAT" /></a>
            <p>Estrategia, diseño y contenido para estudios fitness.</p>
          </div>
          <div className="footer-column">
            <span>EXPLORA</span>
            <a href="#servicios">Servicios</a>
            <a href="#proyectos">Proyectos</a>
            <a href="#proceso">Proceso</a>
          </div>
          <div className="footer-column">
            <span>HABLEMOS</span>
            <a href={whatsappHref} target={whatsappNumber ? "_blank" : undefined} rel={whatsappNumber ? "noopener noreferrer" : undefined}>Escríbenos por WhatsApp</a>
            <p>Aguascalientes, México</p>
          </div>
          <div className="footer-signoff">
            <span>BUILT TO MOVE.</span>
            <img src="/the-heat-mark.svg" alt="" />
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} THE HEAT. ALL RIGHTS RESERVED.</span>
          <span>ESTRATEGIA / CONTENIDO / DISEÑO / MERCH</span>
          <a href="#inicio">VOLVER ARRIBA ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default App;

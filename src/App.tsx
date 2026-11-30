import { useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Camera,
  Check,
  Clapperboard,
  Layers,
  MapPin,
  Menu,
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
  poster: string;
  offset: string;
};

const projects: Project[] = [
  {
    title: "Parkour EVO",
    discipline: "Parkour · Academia",
    service: "Producción audiovisual",
    video: "https://res.cloudinary.com/jfum298a/video/upload/q_auto,w_720/v1794329742/the-heat-landing/parkour-evo.mp4",
    poster: "https://res.cloudinary.com/jfum298a/video/upload/so_6,w_900,f_jpg/v1794329742/the-heat-landing/parkour-evo.jpg",
    offset: "01",
  },
  {
    title: "Pilates Mat",
    discipline: "Pilates · Estudio",
    service: "Contenido para redes",
    video: "https://res.cloudinary.com/jfum298a/video/upload/q_auto,w_720/v1794329750/the-heat-landing/pilates-mat.mp4",
    poster: "https://res.cloudinary.com/jfum298a/video/upload/so_42,w_900,f_jpg/v1794329750/the-heat-landing/pilates-mat.jpg",
    offset: "02",
  },
  {
    title: "Yoga Sabinal",
    discipline: "Yoga · Comunidad",
    service: "Cobertura audiovisual",
    video: "https://res.cloudinary.com/jfum298a/video/upload/q_auto,w_720/v1794329756/the-heat-landing/yoga-sabinal.mp4",
    poster: "https://res.cloudinary.com/jfum298a/video/upload/so_30,w_900,f_jpg/v1794329756/the-heat-landing/yoga-sabinal.jpg",
    offset: "03",
  },
  {
    title: "Academia de Box",
    discipline: "Box · Entrenamiento",
    service: "Producción audiovisual",
    video: "https://res.cloudinary.com/jfum298a/video/upload/q_auto,w_720/v1794329762/the-heat-landing/academia-box.mp4",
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
  const [playing, setPlaying] = useState(false);

  return (
    <article className={`project-card ${playing ? "is-playing" : ""}`}>
      <div className="project-media">
        {playing ? (
          <video
            className="project-video"
            src={project.video}
            poster={project.poster}
            controls
            autoPlay
            playsInline
            preload="metadata"
          />
        ) : (
          <button
            className="project-poster"
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Reproducir proyecto ${project.title}`}
          >
            <img src={project.poster} alt={`Producción audiovisual para ${project.title}`} loading="lazy" />
            <span className="project-play"><Play size={18} fill="currentColor" /></span>
            <span className="project-poster-label">VER PIEZA</span>
          </button>
        )}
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
  const bookingUrl = (import.meta.env.VITE_BOOKING_URL as string | undefined)?.trim();
  const formEndpoint = (import.meta.env.VITE_FORM_ENDPOINT as string | undefined)?.trim();
  const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.replace(/\D/g, "");
  const contactEmail = (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim();
  const bookingHref = "#contacto";

  const closeMenu = () => setMenuOpen(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    setFormStatus("");

    if (formEndpoint) {
      try {
        const response = await fetch(formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        if (!response.ok) throw new Error("No fue posible enviar la solicitud.");
        setFormStatus("¡Listo! Recibimos tus datos. Nos pondremos en contacto contigo.");
        form.reset();
      } catch {
        setFormStatus("No pudimos enviar tu solicitud. Inténtalo de nuevo o contáctanos por otro medio.");
      }
      return;
    }

    const message = [
      "Hola, THE HEAT. Me interesa agendar una llamada de diagnóstico.",
      `Nombre: ${payload.name ?? ""}`,
      `Estudio / marca: ${payload.studio ?? ""}`,
      `WhatsApp: ${payload.phone ?? ""}`,
      `Correo: ${payload.email ?? ""}`,
      `Servicio: ${payload.service ?? ""}`,
      `Contexto: ${payload.message ?? ""}`,
    ].join("\n");

    if (whatsappNumber) {
      const whatsappWindow = window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
      setFormStatus(whatsappWindow ? "Se abrió WhatsApp con tu solicitud preparada. Solo falta enviarla." : "Tu navegador bloqueó la ventana de WhatsApp. Permite las ventanas emergentes o utiliza otro medio de contacto.");
      return;
    }

    if (contactEmail) {
      window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent("Solicitud de llamada — THE HEAT")}&body=${encodeURIComponent(message)}`;
      setFormStatus("Se abrió tu correo con la solicitud preparada. Solo falta enviarla.");
      return;
    }

    setFormStatus("El formulario está diseñado, pero todavía falta conectar el destino de los mensajes. Configura VITE_FORM_ENDPOINT, VITE_WHATSAPP_NUMBER o VITE_CONTACT_EMAIL.");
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
          <a className="nav-cta" href={bookingHref} target={bookingUrl ? "_blank" : undefined} rel={bookingUrl ? "noreferrer" : undefined} onClick={closeMenu}>
            Hablemos de tu estudio <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="inicio">
          <img
            className="hero-background-image"
            src="https://res.cloudinary.com/jfum298a/image/upload/v1794356523/para-quien-galli.png"
            alt=""
            aria-hidden="true"
          />
          <div className="hero-image-overlay" aria-hidden="true" />
          <div className="hero-topline">
            <span>THE HEAT / ESTUDIO CREATIVO · AGUASCALIENTES</span>
            <span className="hero-topline-right"><span className="live-dot" /> ESTRATEGIA · CONTENIDO · DISEÑO</span>
          </div>
          <div className="hero-content">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> PARA ESTUDIOS FITNESS QUE QUIEREN CRECER</p>
              <h1>TU ESTUDIO <span className="hero-title-accent">PUEDE VENDER MÁS.</span></h1>
              <p className="hero-description">Estrategia, diseño y contenido para convertir atención en consultas.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#contacto">Quiero más consultas <ArrowUpRight size={18} /></a>
                <a className="button button-ghost" href="#proyectos">Ver trabajo real <ArrowDown size={16} /></a>
              </div>
              <div className="hero-footnote"><span>ESTRATEGIA + CREATIVIDAD</span><span>PARA NEGOCIOS EN MOVIMIENTO</span></div>
            </div>
          </div>
          <div className="hero-bottomline">
            <span>ESTUDIOS FITNESS</span><span>MARCAS PERSONALES</span>
            <span>COMUNICACIÓN CON OBJETIVO</span>
            <a className="scroll-cue" href="#proyectos">VER PROYECTOS <ArrowDown size={14} /></a>
          </div>
        </section>

        <section className="proof-strip" aria-label="Proyectos reales del portafolio">
          <span className="proof-label">TRABAJO REAL / PORTAFOLIO</span>
          <div className="proof-names">
            {projects.map((project) => <a key={project.offset} href="#proyectos">{project.title}</a>)}
          </div>
        </section>

        <section className="manifesto-section section-pad" id="problema">
          <div className="section-kicker dark-kicker"><span>01</span><span>EL PROBLEMA</span><span className="kicker-rule" /></div>
          <div className="manifesto-layout">
            <div className="manifesto-heading">
              <h2>¿POR QUÉ TU ESTUDIO<br /><span>NO VENDE MÁS?</span></h2>
            </div>
            <div className="manifesto-copy">
              <p className="manifesto-lead">Publicar no basta. Necesitas dirección.</p>
              <a className="text-link" href="#contacto">Detectemos qué falta <ArrowUpRight size={17} /></a>
            </div>
          </div>
          <div className="pain-grid">
            <article className="pain-card"><span>01 / ATRACCIÓN</span><h3>PUBLICAS, PERO<br />NO TE ESCRIBEN.</h3></article>
            <article className="pain-card pain-card-featured"><span>02 / DIFERENCIACIÓN</span><h3>ERES DIFERENTE,<br />PERO NO SE NOTA.</h3></article>
            <article className="pain-card"><span>03 / CONSTANCIA</span><h3>NO TE ALCANZA<br />EL TIEMPO.</h3></article>
          </div>
        </section>

        <section className="work-section section-pad" id="proyectos">
          <div className="section-kicker dark-kicker"><span>02</span><span>TRABAJO EN MOVIMIENTO</span><span className="kicker-rule" /><span className="kicker-side">PIEZAS REALES / PRODUCCIÓN THE HEAT</span></div>
          <div className="work-heading"><h2>EL TRABAJO<br /><span>HABLA.</span></h2></div>
          <div className="projects-grid">
            {projects.map((project) => <ProjectCard key={project.offset} project={project} />)}
          </div>
          <div className="work-bottom"><span>PROYECTOS PRODUCIDOS POR THE HEAT</span><a className="text-link" href="#contacto">Quiero crear algo así <ArrowUpRight size={17} /></a></div>
        </section>

        <section className="services-section section-pad" id="servicios">
          <div className="section-kicker light-kicker"><span>03</span><span>LO QUE HACEMOS</span><span className="kicker-rule" /><span className="kicker-side">CREATIVIDAD CON DIRECCIÓN</span></div>
          <div className="services-intro"><h2>LO QUE TU MARCA<br /><span>NECESITA.</span></h2></div>
          <div className="services-grid">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article className={"service-card service-" + service.accent} key={service.number}>
                  <div className="service-card-top"><span>{service.number} / SERVICIO</span><Icon size={24} strokeWidth={1.5} /></div>
                  <div className="service-card-content">
                    <h3>{service.title}</h3>
                    <ul>{service.items.map((item) => <li key={item}><Check size={14} />{item}</li>)}</ul>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="services-bottom-cta"><a className="text-link light-link" href="#contacto">Cuéntanos qué necesitas <ArrowUpRight size={17} /></a></div>
        </section>

        <section className="process-section section-pad" id="proceso">
          <div className="section-kicker dark-kicker"><span>04</span><span>EL PROCESO</span><span className="kicker-rule" /></div>
          <div className="process-heading"><h2>DE LA IDEA<br /><span>A LA ACCIÓN.</span></h2></div>
          <div className="process-grid">
            {process.map((step) => {
              const Icon = step.icon;
              return (
                <article className="process-step" key={step.number}>
                  <div className="process-step-top"><span>{step.number}</span><Icon size={22} strokeWidth={1.5} /></div>
                  <h3>{step.title}</h3><p>{step.description}</p>
                  <span className="process-step-line" />
                </article>
              );
            })}
          </div>
        </section>

        <section className="contact-section section-pad" id="contacto">
          <div className="contact-intro">
            <div className="section-kicker dark-kicker"><span>05</span><span>EL SIGUIENTE MOVIMIENTO / HABLEMOS</span><span className="kicker-rule" /></div>
            <p className="contact-pretitle">LA PRIMERA CONVERSACIÓN ES EL COMIENZO.</p>
            <h2>HAGAMOS QUE<br /><span>SE NOTE.</span></h2>
            <p>Déjanos tus datos. Hablemos de cómo atraer más consultas a tu estudio.</p>
            <div className="contact-location"><MapPin size={17} /><span>Aguascalientes, México</span></div>
            {bookingUrl && <a className="contact-booking" href={bookingUrl} target="_blank" rel="noreferrer">¿Prefieres agendar directamente? <ArrowUpRight size={15} /></a>}
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-heading"><span>CONTACTO / THE HEAT</span><span>DATOS SEGUROS / SIN COMPROMISO</span></div>
            <div className="form-row">
              <label><span>Tu nombre *</span><input name="name" type="text" autoComplete="name" placeholder="¿Cómo te llamas?" required /></label>
              <label><span>Tu estudio o marca *</span><input name="studio" type="text" autoComplete="organization" placeholder="Nombre de tu negocio" required /></label>
            </div>
            <div className="form-row">
              <label><span>WhatsApp *</span><input name="phone" type="tel" autoComplete="tel" placeholder="449 000 0000" required /></label>
              <label><span>Correo (opcional)</span><input name="email" type="email" autoComplete="email" placeholder="tu@correo.com" /></label>
            </div>
            <label><span>¿Qué necesitas?</span>
              <select name="service" defaultValue="">
                <option value="">Elige una opción (opcional)</option>
                <option value="Branding">Branding</option>
                <option value="Gestión de redes sociales">Gestión de redes sociales</option>
                <option value="Producción audiovisual">Producción audiovisual</option>
                <option value="Merch">Merch</option>
                <option value="Diseño integral interdisciplinario">Diseño integral interdisciplinario</option>
                <option value="Solución integral">Una solución integral</option>
                <option value="Aún no lo tengo claro">Aún no lo tengo claro</option>
              </select>
            </label>
            <div className="form-footer">
              <p>Usaremos tus datos solo para responder a tu solicitud.</p>
              <button className="button button-dark" type="submit">Quiero una propuesta <ArrowUpRight size={17} /></button>
            </div>
            {formStatus && <p className="form-status" role="status">{formStatus}</p>}
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#inicio" aria-label="Volver al inicio"><img src="/the-heat-signature-dark.svg" alt="THE HEAT" /></a>
            <p>Estrategia, diseño y contenido para estudios que quieren crecer.</p>
          </div>
          <div className="footer-column">
            <span>EXPLORA</span>
            <a href="#servicios">Servicios</a>
            <a href="#proyectos">Proyectos</a>
            <a href="#proceso">Proceso</a>
          </div>
          <div className="footer-column">
            <span>HABLEMOS</span>
            <a href="#contacto">Agenda una llamada</a>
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

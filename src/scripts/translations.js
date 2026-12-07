/**
 * Bidiex Studio — i18n dictionary (ES / EN)
 * Keys are referenced from markup via data-i18n / data-i18n-placeholder /
 * data-i18n-aria / data-i18n-title / data-i18n-alt.
 *
 * Project and capability copy is not typed here: it lives, in both languages,
 * in src/data/, and the keys for it are derived at the bottom of this file.
 */
import { projects, localizeProject } from '../data/projects.js';
import { services, serviceKeys } from '../data/services.js';
import { policyKeys } from '../data/privacy.js';

export const translations = {
    es: {
        // Navbar
        "nav.about": "Nosotros",
        "nav.projects": "Proyectos",
        "nav.services": "Servicios",
        "nav.founder": "Fundador",
        "nav.cta": "Iniciar Proyecto",
        "lang.es": "Español, pesos colombianos (COP)",
        "lang.en": "English, US dollars (USD)",
        "nav.home": "Bidiex, ir al inicio",
        "nav.menu": "Abrir menú",
        
        // Hero
        "hero.title": "Software que impulsa tu emprendimiento",
        "hero.subtitle": "Diseñamos y construimos webs, plataformas SaaS y apps que hacen crecer tu negocio.",
        "hero.ctaPrimary": "Ver Proyectos",
        "hero.ctaSecondary": "Contáctanos",
        "hero.card.balance": "Disponible ahora",
        "hero.card.period": "Quincena",
        "hero.card.next": "Próximo fijo",
        "hero.card.rent": "Arriendo · día 30",
        "hero.card.shipping": "Lanzando",
        "hero.card.android": "Android y SaaS a medida",
        "hero.card.direct": "Descarga directa",
        "hero.card.noStore": "Sin cuentas ni nube",
        "hero.card.reminder": "Recordatorio",
        "hero.card.soat": "SOAT vence",
        "hero.card.days": "en 12 días",
        "hero.card.notice": "Te avisamos a las 9:00 a. m.",
        "services.eyebrow": "Lo que hacemos",
        "services.lead": "Del diseño al producto en producción: un solo equipo para la idea, la interfaz, el código y lo que viene después.",
        
        // Capabilities
        "cap.1": "Desarrollo de Software",
        "cap.2": "Branding",
        "cap.3": "Automatización",
        "cap.4": "Productos Digitales",
        "cap.5": "Inteligencia Artificial",
        
        // About
        "about.label": "[ Nosotros ]",
        "about.title": "Quiénes somos",
        "about.p1": "Bidiex es un estudio independiente de productos digitales enfocado en crear software, soluciones de automatización, experiencias digitales y herramientas escalables para emprendedores y empresas.",
        "about.p2": "Creemos en la precisión por encima de la decoración. Cada producto que construimos está diseñado para ser funcional, hermoso y fundamentalmente robusto.",
        
        // Projects
        "projects.label": "[ Proyectos ]",
        "projects.title": "Nuestros Proyectos",
        "projects.eyebrow": "Proyectos",
        "projects.lead": "Productos que diseñamos, construimos y mantenemos: plataformas SaaS, webs y apps Android.",
        "projects.web": "Web y SaaS",
        "projects.apps": "Apps Android",
        "projects.appsNote": "Descarga directa · sin cuentas ni nube",
        "projects.web.kicker": "Para tu negocio",
        "projects.web.title": "Tu negocio, al día desde cualquier pantalla.",
        "projects.web.text": "Pedidos, ventas y clientes en un panel que abres desde el navegador, sin instalar nada.",
        "projects.web.chip": "Pedido confirmado",
        "projects.web.alt": "Dueña de un restaurante revisando su panel en el portátil",
        "projects.apps.kicker": "Para tu día a día",
        "projects.apps.title": "Apps que ordenan lo cotidiano.",
        "projects.apps.text": "Tus finanzas, tu carro y tu celular en orden, con apps que funcionan sin cuentas ni nube.",
        "projects.apps.chip": "SOAT en 12 días",
        "projects.apps.alt": "Joven sonriendo mientras usa una app en su celular",
        "project.details": "Detalles",
        "status.active": "En producción",
        "status.dev": "En desarrollo",
        "status.apk": "APK disponible",
        "project.download": "Descargar APK",
        "project.visit": "Visitar sitio",
        "project.view": "Ver proyecto",
        "project.soon": "Próximamente",

        // Project modal
        "modal.challenge": "El reto",
        "modal.solution": "La solución",
        "modal.impact": "Lo que cambia",
        "modal.includes": "Qué incluye",
        "modal.stack": "Construido con",
        "modal.similar": "Quiero algo así",
        "modal.close": "Cerrar",
        
        // Services
        "services.label": "[ Estudio ]",
        "services.title": "Nuestras Capacidades",
        "services.more": "Conocer más",

        // Capability pages
        "srvpage.back": "Todas las capacidades",
        "srvpage.pains": "¿Te suena?",
        "srvpage.approach": "Cómo lo resolvemos",
        "srvpage.what": "Qué te entregamos",
        "srvpage.cases": "Lo hemos hecho antes",
        "srvpage.caseCta": "Ver el caso",
        "srvpage.how": "Paso a paso",
        "srvpage.output": "Entregable",
        "srvpage.notfit": "Mejor no, si…",
        "srvpage.faq": "Preguntas frecuentes",
        "srvpage.closing": "Cuéntanos en qué punto estás y qué quieres lograr. Con eso basta para empezar.",
        "srvpage.others": "Otras capacidades",
        
        // Stack
        "stack.label":   "[ Stack ]",
        "stack.title":   "Construido con las herramientas correctas",
        
        // Process
        "process.label": "[ Proceso ]",
        "process.title": "Cómo Construimos",
        "process.s1.title": "Descubrimiento",
        "process.s1.desc": "Entender tu negocio, tus objetivos y el espacio del problema antes de escribir una sola línea de código.",
        "process.s2.title": "Planificación",
        "process.s2.desc": "Arquitectar la solución, definir el stack tecnológico y trazar el recorrido del usuario.",
        "process.s3.title": "Diseño",
        "process.s3.desc": "Crear una interfaz y experiencia de usuario premium que se alinee con tu identidad de marca.",
        "process.s4.title": "Desarrollo",
        "process.s4.desc": "Construir el producto con código escalable, mantenible y de alto rendimiento.",
        "process.s5.title": "Lanzamiento",
        "process.s5.desc": "Desplegar el software, asegurar métricas de rendimiento y gestionar la salida a producción.",
        "process.s6.title": "Soporte",
        "process.s6.desc": "Proveer mantenimiento continuo, optimizaciones y escalar la infraestructura a medida que creces.",
        
        // Why Us
        "why.label": "[ Ventaja ]",
        "why.title": "Por qué elegirnos.",
        "why.c1.title": "Tecnologías Modernas",
        "why.c1.desc": "Aprovechamos los stacks tecnológicos más resilientes y actuales.",
        "why.c2.title": "Arquitectura Escalable",
        "why.c2.desc": "Construido para manejar el crecimiento desde el primer día.",
        "why.c3.title": "Comunicación Rápida",
        "why.c3.desc": "Acceso directo, sin burocracia corporativa.",
        "why.c4.title": "Atención al Detalle",
        "why.c4.desc": "Ejecución de diseño perfecta al pixel.",
        "why.c5.title": "Visión a Largo Plazo",
        "why.c5.desc": "Hacemos ingeniería pensada para el futuro.",
        
        // Contact
        "contact.label": "Consultas",
        "footer.kicker": "¿Tienes una idea?",
        "footer.ctaTitle": "Hagámosla realidad.",
        "footer.whatsapp": "Escríbenos por WhatsApp",
        "footer.brief": "Enviar un brief",
        "project.get": "Descargar",
        "contact.title": "Construyamos algo.",
        "contact.subtitle": "Cuéntanos tu proyecto y te respondemos por correo.",
        "contact.service": "¿Qué servicio te interesa?",
        "contact.budget": "Presupuesto mensual",
        "contact.service.pick": "Elige un servicio",
        "contact.budget.opt1": "200.000 COP - 400.000 COP",
        "contact.budget.opt2": "400.000 COP - 800.000 COP",
        "contact.budget.opt3": "800.000 COP - 1.000.000 COP",
        "contact.budget.opt4": ">1.000.000 COP",
        "contact.name": "Nombre",
        "contact.name.placeholder": "Ej. Juan Pérez",
        "contact.company": "Compañía",
        "contact.company.placeholder": "Ej. Acme Corp",
        "contact.email": "Correo",
        "contact.email.placeholder": "juan@ejemplo.com",
        "contact.phone": "Teléfono",
        "contact.phone.title": "El teléfono debe tener 10 dígitos y empezar por 3",
        "contact.unspecified": "No especificado",
        "contact.project": "Cuéntanos sobre tu proyecto",
        "contact.project.placeholder": "Describe brevemente lo que quieres construir...",
        "contact.source": "¿Dónde escuchaste sobre nosotros?",
        "contact.source.opt1": "Instagram",
        "contact.source.opt2": "YouTube",
        "contact.source.opt3": "Google",
        "contact.source.opt4": "Anuncio",
        "contact.source.opt5": "Referencia",
        "contact.terms": "He leído y acepto la ",
        "contact.terms.link": "Política de Tratamiento de Datos Personales",
        "contact.submit": "Enviar mensaje",
        "contact.submit.note": "Te responderemos al correo que nos indiques.",
        "contact.sending": "Enviando...",
        "contact.success": "¡Gracias! Recibimos tu mensaje y te escribiremos pronto.",
        "contact.error": "No pudimos enviar tu mensaje. Inténtalo de nuevo o escríbenos a soportebidiex@gmail.com.",
        "contact.step.service": "Servicio",
        "contact.step.budget": "Inversión",
        "contact.step.details": "Tus datos",
        "contact.step.project": "Proyecto",
        
        // Footer & Utils
        "footer.tag": "Agencia Digital",
        "footer.privacy": "Política de Privacidad",
        "footer.terms": "Términos",
        "footer.contact": "Contacto",
        "footer.rights": "Todos los derechos reservados.",
        "btn.totop": "Volver arriba",
        
        // 404
        "404.doctitle": "404 — Página No Encontrada | Bidiex",
        "404.title": "Página no encontrada",
        "404.desc": "La página que estás buscando no existe o ha sido movida.",
        "404.btn": "Volver al Inicio"
    },
    en: {
        // Navbar
        "nav.about": "About",
        "nav.projects": "Projects",
        "nav.services": "Services",
        "nav.founder": "Founder",
        "nav.cta": "Start Project",
        "lang.es": "Español, pesos colombianos (COP)",
        "lang.en": "English, US dollars (USD)",
        "nav.home": "Bidiex, go to home",
        "nav.menu": "Open menu",
        
        // Hero
        "hero.title": "Software that powers your business",
        "hero.subtitle": "We design and build websites, SaaS platforms and apps that help your business grow.",
        "hero.ctaPrimary": "View Projects",
        "hero.ctaSecondary": "Contact Us",
        "hero.card.balance": "Available now",
        "hero.card.period": "Pay period",
        "hero.card.next": "Next fixed item",
        "hero.card.rent": "Rent · on the 30th",
        "hero.card.shipping": "Shipping",
        "hero.card.android": "Android apps and custom SaaS",
        "hero.card.direct": "Direct download",
        "hero.card.noStore": "No accounts, no cloud",
        "hero.card.reminder": "Reminder",
        "hero.card.soat": "Insurance due",
        "hero.card.days": "in 12 days",
        "hero.card.notice": "We remind you at 9:00 a.m.",
        "services.eyebrow": "What we do",
        "services.lead": "From design to a product in production: one team for the idea, the interface, the code and what comes after.",
        
        // Capabilities
        "cap.1": "Software Development",
        "cap.2": "Branding",
        "cap.3": "Automation",
        "cap.4": "Digital Products",
        "cap.5": "Artificial Intelligence",
        
        // About
        "about.label": "[ About ]",
        "about.title": "Who we are",
        "about.p1": "Bidiex is an independent digital product studio focused on creating software, automation solutions, digital experiences and scalable tools for entrepreneurs and businesses.",
        "about.p2": "We believe in precision over decoration. Every product we build is designed to be functional, beautiful, and fundamentally robust.",
        
        // Projects
        "projects.label": "[ Projects ]",
        "projects.title": "Our projects",
        "projects.eyebrow": "Projects",
        "projects.lead": "Products we design, build and maintain: SaaS platforms, websites and Android apps.",
        "projects.web": "Web and SaaS",
        "projects.apps": "Android apps",
        "projects.appsNote": "Direct download · no accounts, no cloud",
        "projects.web.kicker": "For your business",
        "projects.web.title": "Your business, up to date on any screen.",
        "projects.web.text": "Orders, sales and customers in a dashboard you open in the browser, with nothing to install.",
        "projects.web.chip": "Order confirmed",
        "projects.web.alt": "Restaurant owner checking her dashboard on a laptop",
        "projects.apps.kicker": "For your everyday",
        "projects.apps.title": "Apps that sort out the everyday.",
        "projects.apps.text": "Your money, your car and your phone in order, with apps that work without accounts or cloud.",
        "projects.apps.chip": "Car insurance due in 12 days",
        "projects.apps.alt": "Young man smiling while using an app on his phone",
        "project.details": "Details",
        "status.active": "Live",
        "status.dev": "In development",
        "status.apk": "APK available",
        "project.download": "Download APK",
        "project.visit": "Visit site",
        "project.view": "View project",
        "project.soon": "Coming soon",

        // Project modal
        "modal.challenge": "The challenge",
        "modal.solution": "The solution",
        "modal.impact": "What changes",
        "modal.includes": "What's included",
        "modal.stack": "Built with",
        "modal.similar": "I want something like this",
        "modal.close": "Close",
        
        // Services
        "services.label": "[ Studio ]",
        "services.title": "Our Capabilities",
        "services.more": "Learn more",

        // Capability pages
        "srvpage.back": "All capabilities",
        "srvpage.pains": "Sound familiar?",
        "srvpage.approach": "How we solve it",
        "srvpage.what": "What you get",
        "srvpage.cases": "Where we have done it",
        "srvpage.caseCta": "See the case",
        "srvpage.how": "Step by step",
        "srvpage.output": "Deliverable",
        "srvpage.notfit": "Probably not a fit if…",
        "srvpage.faq": "Questions we get",
        "srvpage.closing": "Tell us where you are and what you want to achieve. That is enough to get started.",
        "srvpage.others": "Other capabilities",
        
        // Stack
        "stack.label":   "[ Stack ]",
        "stack.title":   "Built with the right tools",
        
        // Process
        "process.label": "[ Process ]",
        "process.title": "How We Build",
        "process.s1.title": "Discovery",
        "process.s1.desc": "Understanding your business, goals, and the problem space before writing a single line of code.",
        "process.s2.title": "Planning",
        "process.s2.desc": "Architecting the solution, defining the tech stack, and mapping out user journeys.",
        "process.s3.title": "Design",
        "process.s3.desc": "Crafting a premium user interface and experience that aligns with your brand identity.",
        "process.s4.title": "Development",
        "process.s4.desc": "Building the product with scalable, maintainable, and highly performant code.",
        "process.s5.title": "Launch",
        "process.s5.desc": "Deploying the software, ensuring performance metrics, and managing the rollout.",
        "process.s6.title": "Support",
        "process.s6.desc": "Providing ongoing maintenance, optimizations, and scaling infrastructure as you grow.",
        
        // Why Us
        "why.label": "[ Advantage ]",
        "why.title": "Why partner with us.",
        "why.c1.title": "Modern Technologies",
        "why.c1.desc": "We leverage the latest resilient tech stacks.",
        "why.c2.title": "Scalable Architecture",
        "why.c2.desc": "Built to handle growth from day one.",
        "why.c3.title": "Fast Communication",
        "why.c3.desc": "Direct access, zero corporate bloat.",
        "why.c4.title": "Attention to Detail",
        "why.c4.desc": "Pixel-perfect design execution.",
        "why.c5.title": "Long-term Vision",
        "why.c5.desc": "We engineer for the future.",
        
        // Contact
        "contact.label": "Inquiries",
        "footer.kicker": "Got an idea?",
        "footer.ctaTitle": "Let’s make it real.",
        "footer.whatsapp": "Message us on WhatsApp",
        "footer.brief": "Send a brief",
        "project.get": "Download",
        "contact.title": "Let's build something.",
        "contact.subtitle": "Tell us about your project and we'll reply by email.",
        "contact.service": "What service are you interested in?",
        "contact.budget": "Monthly budget",
        "contact.service.pick": "Choose a service",
        // The ES ranges in USD at the average official TRM from Oct 2025 to
        // Oct 2026 (3,576 COP per dollar, datos.gov.co), rounded to 5.
        "contact.budget.opt1": "55 USD - 110 USD",
        "contact.budget.opt2": "110 USD - 225 USD",
        "contact.budget.opt3": "225 USD - 280 USD",
        "contact.budget.opt4": ">280 USD",
        "contact.name": "Name",
        "contact.name.placeholder": "e.g. John Doe",
        "contact.company": "Company",
        "contact.company.placeholder": "e.g. Acme Corp",
        "contact.email": "Email",
        "contact.email.placeholder": "john@example.com",
        "contact.phone": "Phone",
        "contact.phone.title": "The phone number must have 10 digits and start with 3",
        "contact.unspecified": "Not specified",
        "contact.project": "Tell us about your project",
        "contact.project.placeholder": "Briefly describe what you want to build...",
        "contact.source": "Where did you hear about us?",
        "contact.source.opt1": "Instagram",
        "contact.source.opt2": "YouTube",
        "contact.source.opt3": "Google",
        "contact.source.opt4": "Ad",
        "contact.source.opt5": "Referral",
        "contact.terms": "I have read and accept the ",
        "contact.terms.link": "Personal Data Processing Policy",
        "contact.submit": "Send message",
        "contact.submit.note": "We'll reply to the email you give us.",
        "contact.sending": "Sending...",
        "contact.success": "Thank you! We got your message and will write back soon.",
        "contact.error": "We couldn't send your message. Please try again or email us at soportebidiex@gmail.com.",
        "contact.step.service": "Service",
        "contact.step.budget": "Investment",
        "contact.step.details": "Your details",
        "contact.step.project": "Project",
        
        // Footer & Utils
        "footer.tag": "Digital Agency",
        "footer.privacy": "Privacy Policy",
        "footer.terms": "Terms",
        "footer.contact": "Contact",
        "footer.rights": "All rights reserved.",
        "btn.totop": "Back to top",
        
        // 404
        "404.doctitle": "404 — Page Not Found | Bidiex",
        "404.title": "Page not found",
        "404.desc": "The page you are looking for doesn't exist or has been moved.",
        "404.btn": "Return Home"
    }
};

// Derived keys — one source for the prose, whichever language renders it.
for (const lang of ['es', 'en']) {
    const dict = translations[lang];
    for (const project of projects) {
        const p = localizeProject(project, lang);
        dict[`project.${p.id}.tagline`] = p.tagline;
        dict[`project.${p.id}.sector`] = p.tags[p.tags.length - 1];
        dict[`project.${p.id}.preview`] = (lang === 'es' ? 'Vista previa de ' : 'Preview of ') + p.name;
        dict[`project.${p.id}.problem`] = p.problem;
        p.outcome.forEach((o, i) => { dict[`project.${p.id}.outcome${i}`] = o; });
    }
    for (const service of services) {
        Object.assign(dict, serviceKeys(service, lang));
    }
    Object.assign(dict, policyKeys(lang));
}

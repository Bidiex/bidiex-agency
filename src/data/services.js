/**
 * Bidiex Studio — Capabilities (the Services bento on the home page).
 *
 * `span` maps to the .bento-span-* classes of the 12-column bento grid:
 *   row 1 → 5 + 7 · row 2 → 4 + 4 + 4 · row 3 → 5 + 7
 *
 * Every piece of copy lives here in both languages. The Spanish text is what
 * the build renders; serviceKeys() below flattens it into the srv.* keys, so
 * the i18n runtime can swap each node without a second copy.
 */
export const services = [
    {
        id: "design",
        span: 5,
        icon: "pen-tool",
        title: "Diseño UI/UX",
        desc: "Interfaces para apps y plataformas web, diseñadas a partir de lo que tus usuarios intentan hacer y entregadas listas para desarrollo.",
        en: {
            title: "UI/UX Design",
            desc: "Interfaces for apps and web platforms, designed around what your users are trying to do and handed over ready to build.",
        },
    },
    {
        id: "dev",
        span: 7,
        icon: "code-xml",
        title: "Desarrollo de Software",
        desc: "Productos SaaS, apps para iOS y Android y sistemas internos, construidos en entregas semanales que puedes probar.",
        en: {
            title: "Software Development",
            desc: "SaaS products, iOS and Android apps and internal systems, built in weekly releases you can try.",
        },
    },
    {
        id: "web",
        span: 4,
        icon: "layout-dashboard",
        title: "Aplicaciones Web",
        desc: "Paneles, portales de clientes y herramientas internas que funcionan en cualquier navegador, con los datos al día en todas las pantallas.",
        en: {
            title: "Web Applications",
            desc: "Dashboards, customer portals and internal tools that run in any browser, with the data current on every screen.",
        },
    },
    {
        id: "auto",
        span: 4,
        icon: "workflow",
        title: "Automatización",
        desc: "Conectamos WhatsApp, tu CRM, la facturación y tus hojas de cálculo para que los datos pasen solos de una herramienta a otra.",
        en: {
            title: "Automation",
            desc: "We connect WhatsApp, your CRM, invoicing and spreadsheets so data moves from one tool to the next on its own.",
        },
    },
    {
        id: "brand",
        span: 4,
        icon: "palette",
        title: "Identidad de Marca",
        desc: "Logotipo, paleta, tipografía y tono de voz, reunidos en un manual que tu equipo puede aplicar en cada canal.",
        en: {
            title: "Brand Identity",
            desc: "Logo, palette, typography and tone of voice, gathered in a guide your team can apply on every channel.",
        },
    },
    {
        id: "landing",
        span: 5,
        icon: "layout-template",
        title: "Landing Pages",
        desc: "Páginas para campañas y lanzamientos: texto, diseño y desarrollo, con carga rápida en el celular y medición de conversiones.",
        en: {
            title: "Landing Pages",
            desc: "Pages for campaigns and launches: copy, design and build, fast on mobile and measuring every conversion.",
        },
    },
    {
        id: "consulting",
        span: 7,
        icon: "compass",
        title: "Consultoría Técnica",
        desc: "Revisamos código, arquitectura e infraestructura, y te entregamos un plan priorizado por impacto, riesgo y costo.",
        en: {
            title: "Technical Consulting",
            desc: "We review code, architecture and infrastructure, and hand you a plan prioritised by impact, risk and cost.",
        },
    },
];

/** The srv.<id>.title / .desc keys of one capability, in one language. */
export function serviceKeys(service, lang) {
    const base = lang === 'es' ? service : { ...service, ...service[lang] };
    return {
        [`srv.${service.id}.title`]: base.title,
        [`srv.${service.id}.desc`]: base.desc,
    };
}

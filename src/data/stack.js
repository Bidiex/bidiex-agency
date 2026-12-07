/**
 * Bidiex Studio — Technology stack, shown as the scrolling band under the hero.
 *
 * The logos live in public/stack/ (one SVG per entry, named after it). They
 * used to come from cdn.simpleicons.org and api.iconify.design on every visit:
 * 16 requests to two third-party hosts competing with the page's own CSS. To
 * add one, save its SVG there with the same name the `file` helper gives.
 * `brand` tints the hover glow. White marks (Expo, OpenAI) are saved in navy, since the page is light.
 */
export const stack = [
    { name: 'JavaScript',           brand: '#F7DF1E' },
    { name: 'TypeScript',           brand: '#3178C6' },
    { name: 'HTML5',                brand: '#E34F26' },
    { name: 'CSS3',                 brand: '#1572B6' },
    { name: 'React Native',         brand: '#61DAFB' },
    { name: 'Supabase',             brand: '#3ECF8E' },
    { name: 'Expo',                 brand: '#0B1033' },
    { name: 'Vite',                 brand: '#646CFF' },
    { name: 'Node.js',              brand: '#5FA04E' },
    { name: 'GSAP',                 brand: '#0AE448' },
    { name: 'Claude',               brand: '#D97757' },
    { name: 'OpenAI',               brand: '#0B1033' },
    { name: 'Gemini',               brand: '#8E75B2' },
    { name: 'Photoshop',            brand: '#31A8FF' },
    { name: 'Illustrator',          brand: '#FF9A00' },
    { name: 'Canva',                brand: '#00C4CC' },
];

const file = (tech) => tech.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.svg';

/** The logo path for one entry of the band, relative to the site root. */
export const iconUrl = (tech) => `/stack/${file(tech)}`;

/**
 * Bidiex Studio — Projects.
 *
 * Single source for both the showcase rows (rendered at build time by
 * Projects.astro) and the detail modal (filled at runtime by main.js), which
 * used to keep two hand-synced copies of the same content.
 *
 * `meta[0]` is the year shown at the right of a row; the rest of `meta` is no
 * longer rendered. Taglines are swapped by i18n through
 * project.<id>.tagline, and are the row's headline.
 *
 * `preview` drives both the row and the modal visual:
 *   { type: 'embed', src }  — live iframe of the real product's hero.
 *   { type: 'image', src }  — static screenshot resolved against /public.
 *   { type: 'app', icon }   — an Android app: its launcher icon, and the modal
 *                             shows its `shots` (phone screenshots in
 *                             public/apps/shots/, label in Spanish and `en`).
 *   null                    — nothing to show yet: the row sets the project's
 *                             name in the frame instead of leaving a hole.
 * `screens` (web projects) are desktop captures of the site and its panel, in
 * public/projects/ at 1440×900, label in Spanish and `en`. When present, the
 * modal shows them as a carousel of browser windows instead of `preview`.
 *
 * Use 'embed' only for sites that allow framing. A site that answers with
 * `X-Frame-Options` or a `frame-ancestors` CSP renders as a blank box, so it
 * has to fall back to an image — TraeGo currently sends SAMEORIGIN.
 *
 * `apk` marks an Android app offered for download. The file lives in the
 * private Supabase bucket `apks` (project bidiex), never in public/: the
 * "Descargar" buttons open DownloadForm, and the `download-request` function
 * emails a link that expires. `file` is only the name; a new version has to be
 * uploaded there and named in that function's APPS as well.
 *
 * `en` carries the English copy of every prose field (see localizeProject);
 * the i18n dictionary derives the row keys from it, so there is no second copy.
 *
 * `problem` / `solution` / `outcome` carry the modal's sales narrative. The
 * order is deliberate: the reader meets the cost of the status quo, then the
 * approach, then what changes. `features` stays as the supporting detail,
 * because a list of capabilities persuades nobody who is not already sold.
 */
export const projects = [
    {
        id: 'traego',
        name: 'TraeGo',
        status: 'active',
        statusLabel: 'En vivo',
        tagline: 'Plataforma SaaS B2B2C de gestión integral de gastronegocios',
        preview: { type: 'image', src: '/traego.webp' },
        screens: [
            { src: '/projects/traego-1.webp', label: 'Página de TraeGo', en: 'TraeGo website' },
            { src: '/projects/traego-2.webp', label: 'Todo el negocio, conectado', en: 'The whole business, connected' },
            { src: '/projects/traego-3.webp', label: 'Catálogo del restaurante', en: 'Restaurant catalogue' },
            { src: '/projects/traego-4.webp', label: 'Panel: gestión de pedidos', en: 'Dashboard: orders' },
            { src: '/projects/traego-5.webp', label: 'Panel: estadísticas del negocio', en: 'Dashboard: business stats' }
        ],
        tech: ['React', 'Node.js', 'Supabase'],
        meta: ['2026', 'SaaS', 'B2B2C'],
        tags: ['Web App', 'Gestión de gastronegocios'],
        problem: 'Las plataformas de domicilios se quedan con una tajada de cada venta y, peor aún, con la relación con el cliente. El restaurante pequeño termina trabajando para la plataforma y sin datos propios.',
        solution: 'Un catálogo digital propio: el comensal pide desde el navegador, el pedido llega formateado a WhatsApp y el negocio conserva la venta, el margen y el contacto.',
        outcome: [
            'Cero comisiones por pedido: las ganancias se quedan en el negocio',
            'Menos errores de cocina, porque el pedido llega estructurado y no dictado por chat',
            'El cliente no instala nada: todo ocurre en el navegador del celular',
            'Domiciliarios, facturación y KPIs en un solo panel'
        ],
        features: [
            'Catálogo / Menú digital',
            'Módulo de domiciliarios',
            'Facturación',
            'Seguimiento de comanda',
            'Personalización de marca',
            'Página de enlaces',
            'KPIs'
        ],
        en: {
            statusLabel: 'Live',
            tagline: 'B2B2C SaaS platform for full restaurant business management',
            tags: ['Web App', 'Restaurant management'],
            problem: 'Delivery platforms take a cut of every sale and, worse, they keep the customer relationship. The small restaurant ends up working for the platform, with no data of its own.',
            solution: 'A catalogue the restaurant owns: diners order from the browser, the order lands formatted in WhatsApp and the business keeps the sale, the margin and the contact.',
            outcome: [
                'Zero per-order commissions: the profit stays in the business',
                'Fewer kitchen mistakes, because orders arrive structured instead of dictated over chat',
                'Customers install nothing: everything happens in their phone browser',
                'Couriers, invoicing and KPIs in a single dashboard'
            ],
            features: [
                'Digital catalogue / menu',
                'Courier module',
                'Invoicing',
                'Order tracking',
                'Brand customisation',
                'Link-in-bio page',
                'KPIs'
            ]
        },
        url: 'https://www.traego.app',
        hasUrl: true
    },
    {
        id: 'invio',
        name: 'Invio',
        status: 'active',
        statusLabel: 'En vivo',
        tagline: 'Servicio B2C de invitaciones digitales para todo tipo de eventos',
        preview: { type: 'image', src: '/invio.webp' },
        screens: [
            { src: '/projects/invio-1.webp', label: 'Página de Invio', en: 'Invio website' },
            { src: '/projects/invio-2.webp', label: 'Panel del anfitrión', en: 'Host dashboard' },
            { src: '/projects/invio-3.webp', label: 'Invitación de ejemplo', en: 'Sample invitation' }
        ],
        tech: ['Next.js', 'Tailwind', 'Stripe'],
        meta: ['2026', 'B2C', 'Web'],
        tags: ['Web', 'Eventos'],
        problem: 'Una invitación en PDF o imagen no confirma asistencia, no se actualiza si algo cambia y obliga al anfitrión a perseguir respuestas una por una por WhatsApp.',
        solution: 'Una invitación web que se comporta como una aplicación —animada, con cuenta regresiva, mapa, música y galería— acompañada de un panel donde el anfitrión ve las confirmaciones en tiempo real.',
        outcome: [
            'Confirmaciones en tiempo real, sin perseguir invitados',
            'Un solo enlace que viaja por WhatsApp, Instagram, correo o código QR',
            'El invitado no instala nada: abre y responde en el navegador',
            'Tres niveles de experiencia, del esencial al luxury'
        ],
        features: [
            'Confirmación de asistentes',
            'Galería de fotos',
            'Dress code',
            'Música personalizada',
            'Invitación animada',
            'Ubicación en Google Maps',
            'Cuenta regresiva al evento'
        ],
        en: {
            statusLabel: 'Live',
            tagline: 'B2C digital invitation service for all types of events',
            tags: ['Web', 'Events'],
            problem: 'A PDF or image invitation cannot confirm attendance, cannot update when plans change and leaves the host chasing replies one by one on WhatsApp.',
            solution: 'A web invitation that behaves like an app —animated, with a countdown, map, music and gallery— paired with a dashboard where the host sees confirmations in real time.',
            outcome: [
                'Real-time RSVPs, without chasing guests',
                'One link that travels over WhatsApp, Instagram, email or QR code',
                'Guests install nothing: they open and reply in the browser',
                'Three experience tiers, from essential to luxury'
            ],
            features: [
                'Guest RSVP',
                'Photo gallery',
                'Dress code',
                'Custom music',
                'Animated invitation',
                'Google Maps location',
                'Event countdown'
            ]
        },
        url: 'https://invio-invitaciones-digitales.vercel.app/',
        hasUrl: true
    },
    {
        id: 'boleet',
        name: 'Boleet',
        status: 'dev',
        statusLabel: 'En desarrollo',
        tagline: 'Plataforma SaaS B2B2C de boletería con QR para eventos pequeños y medianos',
        preview: { type: 'image', src: '/projects/boleet-2.webp' },
        screens: [
            { src: '/projects/boleet-1.webp', label: 'Página de Boleet', en: 'Boleet website' },
            { src: '/projects/boleet-2.webp', label: 'Panel del organizador', en: 'Organiser dashboard' },
            { src: '/projects/boleet-3.webp', label: 'Ventas por confirmar', en: 'Sales to confirm' },
            { src: '/projects/boleet-4.webp', label: 'Página de compra', en: 'Checkout page' }
        ],
        tech: ['Vite', 'TypeScript', 'Supabase'],
        meta: ['2026', 'SaaS', 'B2B2C'],
        tags: ['Web App', 'Eventos y boletería'],
        problem: 'Verbenas y conciertos de hasta 5.000 personas venden por WhatsApp, llevan la lista en Excel y controlan la puerta con manillas fáciles de copiar. Las ticketeras grandes cobran el 10 % y pagan días después.',
        solution: 'Una boletería propia para el organizador: vende desde su enlace, cobra directo por Nequi o Bre-B y cada asistente recibe una entrada con QR firmado que los porteros validan desde el celular, incluso sin señal.',
        outcome: [
            'El dinero llega al organizador al instante: Boleet no toca los pagos',
            'Entradas que no se pueden duplicar: la firma del QR delata las falsas',
            'La puerta sigue funcionando sin internet, con varios porteros a la vez',
            'Ventas, aforo y ritmo de entrada en vivo desde un solo panel'
        ],
        features: [
            'Página de compra propia o insertada en la web del organizador',
            'Pagos por Nequi y Bre-B',
            'QR firmado con validación sin señal',
            'App de portería para varios porteros',
            'Vendedores con enlace propio',
            'Códigos de descuento',
            'Informe y estadísticas del evento'
        ],
        en: {
            statusLabel: 'In development',
            tagline: 'B2B2C SaaS ticketing platform with QR codes for small and mid-sized events',
            tags: ['Web App', 'Events and ticketing'],
            problem: 'Events of up to 5,000 people sell tickets over WhatsApp, keep the list in Excel and guard the door with wristbands anyone can copy. Big ticketing platforms keep 10% and pay out days later.',
            solution: 'The organiser’s own box office: sales from their own link, payment straight to them, and every guest gets a signed QR ticket that door staff validate from their phones, even with no signal.',
            outcome: [
                'Money reaches the organiser instantly: Boleet never touches payments',
                'Tickets that cannot be copied: the QR signature exposes fakes',
                'The door keeps working offline, with several staff at once',
                'Sales, capacity and entry rate live from a single dashboard'
            ],
            features: [
                'Own checkout page, or embedded in the organiser’s website',
                'Local instant payments (Nequi, Bre-B)',
                'Signed QR with offline validation',
                'Door app for multiple staff',
                'Sellers with their own link',
                'Discount codes',
                'Event report and statistics'
            ]
        },
        url: 'https://boleet.vercel.app',
        hasUrl: true
    },
    {
        id: 'sellogo',
        name: 'SelloGo',
        status: 'dev',
        statusLabel: 'En desarrollo',
        tagline: 'Plataforma SaaS B2B2C de tarjetas de fidelización digitales',
        preview: { type: 'image', src: '/projects/sellogo-1.webp' },
        screens: [
            { src: '/projects/sellogo-1.webp', label: 'Página de SelloGo', en: 'SelloGo website' },
            { src: '/projects/sellogo-2.webp', label: 'Sellos, registro y actividad', en: 'Stamps, sign-up and activity' },
            { src: '/projects/sellogo-3.webp', label: 'Configura tu tarjeta', en: 'Set up your card' }
        ],
        tech: ['React Native', 'Firebase'],
        meta: ['2026', 'App', 'B2B2C'],
        tags: ['Web App', 'Fidelización de clientes'],
        problem: 'La tarjeta de sellos de cartón se pierde, se falsifica y no deja un solo dato sobre el cliente que sí vuelve.',
        solution: 'Fidelización digital: el cliente acumula sellos con NFC o QR en el punto de atención, y el negocio ve quién regresa, cada cuánto y después de qué.',
        outcome: [
            'Todas las tarjetas del cliente viven en un mismo lugar',
            'Ventana antifraude en el escaneo, para que el sello se gane en el punto',
            'Datos reales de recurrencia en vez de intuición'
        ],
        features: [
            'Escaneo por NFC o QR en punto de atención',
            'Multitarjetas de fidelización',
            'Registro de usuarios',
            'Activación antifraude de ventana de escaneo'
        ],
        en: {
            statusLabel: 'In development',
            tagline: 'B2B2C SaaS platform for digital loyalty cards',
            tags: ['Web App', 'Customer loyalty'],
            problem: 'The cardboard stamp card gets lost, gets forged and leaves not a single data point about the customer who does come back.',
            solution: 'Digital loyalty: customers collect stamps via NFC or QR at the counter, and the business sees who returns, how often and after what.',
            outcome: [
                'All of a customer’s cards live in one place',
                'Anti-fraud scan window, so a stamp is earned at the counter',
                'Real repeat-visit data instead of gut feeling'
            ],
            features: [
                'NFC or QR scanning at the point of sale',
                'Multiple loyalty cards',
                'User registration',
                'Anti-fraud scan window'
            ]
        },
        url: null,
        hasUrl: false
    },
    {
        id: 'carcopilot',
        name: 'CarCopilot',
        status: 'apk',
        statusLabel: 'APK disponible',
        tagline: 'Controla los gastos de tus vehículos, registra su mantenimiento y lleva un seguimiento de su rendimiento.',
        preview: { type: 'app', icon: '/apps/carcopilot.webp' },
        shots: [
            { src: '/apps/shots/carcopilot-1.webp', label: 'Inicio', en: 'Home' },
            { src: '/apps/shots/carcopilot-2.webp', label: 'Reportes', en: 'Reports' },
            { src: '/apps/shots/carcopilot-3.webp', label: 'Historial', en: 'History' },
            { src: '/apps/shots/carcopilot-4.webp', label: 'Logros', en: 'Achievements' },
            { src: '/apps/shots/carcopilot-5.webp', label: 'Bienvenida', en: 'Welcome' },
        ],
        tech: ['Kotlin', 'Jetpack Compose', 'Room'],
        meta: ['2026', 'App', 'Android'],
        tags: ['App Android', 'Gastos vehiculares'],
        problem: 'El gasto real de un vehículo vive repartido entre recibos, memoria y grupos de WhatsApp: casi nadie sabe cuánto le cuesta de verdad su carro, y el SOAT o la tecnomecánica se acuerdan el día de la multa.',
        solution: 'Una app que registra cada tanqueo, carga, mantenimiento y documento en segundos, calcula el consumo real y avisa antes de cada vencimiento. Todo vive en el teléfono: sin cuentas, sin nube y sin servidores.',
        outcome: [
            'Costo real por kilómetro y consumo de tanque lleno a tanque lleno',
            'Avisos de SOAT, tecnomecánica, impuestos, mantenimiento y pico y placa',
            'Varios vehículos, de combustión o eléctricos, en el mismo garaje',
            'Tus datos no salen del teléfono: solo la copia que tú exportes'
        ],
        features: [
            'Tanqueos y cargas con consumo real',
            'Mantenimientos con catálogo e historial',
            'Documentos con semáforo de vencimiento',
            'Reportes y gasto por mes',
            'Consejos calculados en el teléfono',
            'Widgets en la pantalla de inicio',
            'Copia de seguridad y bloqueo con huella'
        ],
        en: {
            statusLabel: 'APK available',
            tagline: 'Track your vehicles’ expenses, log their maintenance and keep an eye on their performance.',
            tags: ['Android app', 'Vehicle expenses'],
            problem: 'The real cost of a vehicle is scattered across receipts, memory and WhatsApp groups: almost nobody knows what their car truly costs them, and insurance or inspections get remembered on the day of the fine.',
            solution: 'An app that logs every fill-up, charge, service and document in seconds, works out real consumption and warns you before every deadline. Everything lives on the phone: no accounts, no cloud, no servers.',
            outcome: [
                'Real cost per kilometre and full-tank to full-tank consumption',
                'Reminders for insurance, inspection, taxes, maintenance and driving restrictions',
                'Several vehicles, combustion or electric, in the same garage',
                'Your data never leaves the phone, except the backup you export'
            ],
            features: [
                'Fill-ups and charges with real consumption',
                'Maintenance with catalogue and history',
                'Documents with due-date traffic light',
                'Reports and monthly spend',
                'On-device tips',
                'Home-screen widgets',
                'Backup and fingerprint lock'
            ]
        },
        apk: { file: '/apps/carcopilot-0.19.5.apk', version: '0.19.5', size: '6,4 MB', android: '10' },
        url: null,
        hasUrl: false
    },
    {
        id: 'moneycontrol',
        name: 'MoneyControl',
        status: 'apk',
        statusLabel: 'APK disponible',
        tagline: 'Organiza tus ingresos, gastos, deudas y ahorros por quincenas, y toma el control de tu dinero.',
        preview: { type: 'app', icon: '/apps/moneycontrol.webp' },
        shots: [
            { src: '/apps/shots/moneycontrol-1.webp', label: 'Inicio', en: 'Home' },
            { src: '/apps/shots/moneycontrol-2.webp', label: 'Widgets', en: 'Widgets' },
            { src: '/apps/shots/moneycontrol-3.webp', label: 'Tarjetas y deudas', en: 'Cards and debts' },
            { src: '/apps/shots/moneycontrol-4.webp', label: 'Deudas en claro', en: 'Debts, light theme' },
        ],
        tech: ['Kotlin', 'Jetpack Compose', 'Room'],
        meta: ['2026', 'App', 'Android'],
        tags: ['App Android', 'Finanzas personales'],
        problem: 'Llevar las cuentas en un Excel funciona hasta que hay que registrar un gasto en la calle: se anota después, se olvida, y el saldo de la quincena deja de cuadrar con la realidad.',
        solution: 'La lógica de un Excel de finanzas usado por años, llevada al celular: cada quincena con sus fijos, cuotas de deudas y bolsillos de ahorro, lista para registrar en el momento. Sin internet y sin cuentas.',
        outcome: [
            'El saldo disponible y el proyectado, siempre a la vista',
            'Fijos y cuotas de deudas que aparecen solos en cada quincena',
            'Deudas con interés simple o compuesto calculado como en Excel',
            'Tus datos no salen del teléfono: copia JSON y exportación a CSV'
        ],
        features: [
            'Quincenas con cierre y arrastre de saldo',
            'Ingresos y egresos fijos',
            'Deudas y compras con tarjeta a cuotas',
            'Bolsillos de ahorro',
            'Gráfica quincenal o mensual',
            'Categorías editables',
            'Copia de seguridad y CSV para Excel'
        ],
        en: {
            statusLabel: 'APK available',
            tagline: 'Organise your income, expenses, debts and savings by pay period, and take control of your money.',
            tags: ['Android app', 'Personal finance'],
            problem: 'Keeping the books in a spreadsheet works until you need to log an expense on the street: it gets written down later, or forgotten, and the pay-period balance stops matching reality.',
            solution: 'The logic of a finance spreadsheet used for years, brought to the phone: each pay period with its fixed items, debt instalments and savings pockets, ready to log on the spot. No internet, no accounts.',
            outcome: [
                'Available and projected balance always in sight',
                'Fixed items and debt instalments that show up on their own',
                'Simple or compound interest computed just like the spreadsheet',
                'Your data never leaves the phone: JSON backup and CSV export'
            ],
            features: [
                'Pay periods with closing and carry-over',
                'Fixed income and expenses',
                'Debts and card purchases in instalments',
                'Savings pockets',
                'Pay-period or monthly chart',
                'Editable categories',
                'Backup and CSV for Excel'
            ]
        },
        apk: { file: '/apps/moneycontrol-4.29.apk', version: '4.29', size: '6 MB', android: '10' },
        url: null,
        hasUrl: false
    },
    {
        id: 'block',
        name: 'Block',
        status: 'apk',
        statusLabel: 'APK disponible',
        tagline: 'Protege tu tranquilidad bloqueando llamadas de números que no están guardados en tus contactos.',
        preview: { type: 'app', icon: '/apps/block.webp' },
        shots: [
            { src: '/apps/shots/block-1.webp', label: 'Inicio', en: 'Home' },
            { src: '/apps/shots/block-2.webp', label: 'Historial', en: 'History' },
            { src: '/apps/shots/block-3.webp', label: 'Análisis', en: 'Insights' },
            { src: '/apps/shots/block-4.webp', label: 'Reglas', en: 'Rules' },
            { src: '/apps/shots/block-5.webp', label: 'Modo oscuro', en: 'Dark mode' },
        ],
        tech: ['Kotlin', 'Jetpack Compose', 'Room'],
        meta: ['2026', 'App', 'Android'],
        tags: ['App Android', 'Bloqueo de llamadas'],
        problem: 'Cobranzas, ventas y estafas llaman a cualquier hora desde números que cambian cada día. Bloquearlos uno por uno no sirve: el siguiente ya viene de otro número.',
        solution: 'Un filtro que Android consulta antes de que el teléfono suene: si el número no está en tus contactos ni en tu lista blanca, la llamada se rechaza en silencio. Sin internet y sin mandar tus contactos a ningún lado.',
        outcome: [
            'Solo suenan las llamadas de la gente que conoces',
            'Si alguien insiste, su llamada entra: puede ser una urgencia',
            'Modo noche, horarios y pausas de una hora',
            'Nada sale del teléfono: ni contactos ni números'
        ],
        features: [
            'Filtro automático de desconocidos',
            'Lista blanca y lista de bloqueados',
            'Permisos temporales por número',
            'Historial con filtros por fecha',
            'Análisis de quién y cuándo insiste',
            'Widgets de estado y pausa'
        ],
        en: {
            statusLabel: 'APK available',
            tagline: 'Protect your peace of mind by blocking calls from numbers that are not saved in your contacts.',
            tags: ['Android app', 'Call blocking'],
            problem: 'Debt collectors, sales and scams call at any hour from numbers that change every day. Blocking them one by one is useless: the next one already comes from another number.',
            solution: 'A filter Android checks before the phone rings: if the number is not in your contacts or allow list, the call is silently rejected. No internet, and your contacts are never sent anywhere.',
            outcome: [
                'Only the people you know get to ring',
                'If someone insists, their call gets through: it might be urgent',
                'Night mode, schedules and one-hour pauses',
                'Nothing leaves the phone: no contacts, no numbers'
            ],
            features: [
                'Automatic unknown-caller filter',
                'Allow list and block list',
                'Temporary per-number permissions',
                'History with date filters',
                'Insights on who insists and when',
                'Status and pause widgets'
            ]
        },
        apk: { file: '/apps/block-5.3.apk', version: '5.3', size: '4,9 MB', android: '10' },
        url: null,
        hasUrl: false
    },
    {
        id: 'nowaste',
        name: 'NoWaste',
        status: 'apk',
        statusLabel: 'APK disponible',
        tagline: 'Encuentra fotos y videos innecesarios para recuperar espacio en tu dispositivo.',
        preview: { type: 'app', icon: '/apps/nowaste.webp' },
        shots: [
            { src: '/apps/shots/nowaste-1.webp', label: 'Inicio', en: 'Home' },
            { src: '/apps/shots/nowaste-2.webp', label: 'Revisión', en: 'Review' },
            { src: '/apps/shots/nowaste-3.webp', label: 'Vista previa', en: 'Preview' },
            { src: '/apps/shots/nowaste-4.webp', label: 'Modo oscuro', en: 'Dark mode' },
        ],
        tech: ['Kotlin', 'Jetpack Compose', 'ML Kit'],
        meta: ['2026', 'App', 'Android'],
        tags: ['App Android', 'Limpieza de galería'],
        problem: 'Memes, cadenas de WhatsApp, capturas viejas, fotos repetidas o borrosas: la galería se llena sola y limpiarla a mano es tan aburrido que nadie lo hace hasta que el teléfono se queda sin espacio.',
        solution: 'Una revisión periódica que analiza en el propio teléfono lo nuevo de cada noche y propone qué borrar, carpeta por carpeta. Nada se borra sin dos confirmaciones y todo pasa primero por la papelera.',
        outcome: [
            'Espacio liberado sin revisar la galería foto por foto',
            'Detecta repetidas, borrosas, oscuras, capturas de chats, recibos y QR',
            'El análisis ocurre en el teléfono: sin internet',
            'Nada se pierde por error: papelera de 30 días'
        ],
        features: [
            'Escaneo nocturno mientras carga',
            'Revisión por fuente: WhatsApp, Telegram, capturas, descargas',
            'Detección de repetidas y ráfagas',
            'Lectura de texto y QR con ML Kit',
            'Vista previa deslizable',
            'Papelera con restaurar y borrar para siempre'
        ],
        en: {
            statusLabel: 'APK available',
            tagline: 'Find unnecessary photos and videos to free up space on your device.',
            tags: ['Android app', 'Gallery cleanup'],
            problem: 'Memes, WhatsApp chains, old screenshots, duplicate or blurry photos: the gallery fills itself, and cleaning it by hand is so dull that nobody does it until the phone runs out of space.',
            solution: 'A periodic review that analyses each night’s new files on the phone itself and suggests what to delete, folder by folder. Nothing is deleted without two confirmations, and everything goes to the bin first.',
            outcome: [
                'Space freed without going through the gallery photo by photo',
                'Spots duplicates, blurry and dark shots, chat screenshots, receipts and QR codes',
                'Analysis happens on the phone: no internet',
                'Nothing is lost by mistake: 30-day bin'
            ],
            features: [
                'Nightly scan while charging',
                'Review by source: WhatsApp, Telegram, screenshots, downloads',
                'Duplicate and burst detection',
                'Text and QR reading with ML Kit',
                'Swipeable preview',
                'Bin with restore and delete forever'
            ]
        },
        apk: { file: '/apps/nowaste-2.2.apk', version: '2.2', size: '2 MB', android: '11' },
        url: null,
        hasUrl: false
    }
];

/**
 * The project in one language. Spanish lives at the top level because it is
 * what the build renders; `en` only overrides the fields that carry prose, so
 * names, URLs and stacks stay in one place.
 */
export const localizeProject = (project, lang = 'es') =>
    project[lang] ? { ...project, ...project[lang] } : project;

/** Keyed lookup used by the modal, which resolves cards by data-project. */
export const projectsById = Object.fromEntries(projects.map(p => [p.id, p]));

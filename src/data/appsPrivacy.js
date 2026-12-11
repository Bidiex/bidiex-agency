/**
 * Privacy policy of the Bidiex apps (CarCopilot, MoneyControl, Block and
 * NoWaste) — the URL Google Play asks for in each listing. The site's own
 * forms are covered by src/data/privacy.js (/politica-de-datos).
 *
 * It describes what the apps actually do, checked against their manifests
 * and code on 2026-12-10:
 *  - no accounts, no ads, no analytics, nothing sent to Bidiex;
 *  - CarCopilot, Block and NoWaste have no internet permission at all;
 *  - MoneyControl uses the network only to sync, encrypted, with the user's
 *    own PC on private (LAN) addresses;
 *  - receipt and text reading (ML Kit) runs on the phone; Google Play
 *    services downloads the model;
 *  - Android's automatic backup is off (allowBackup=false); the only copy is
 *    the file the user exports.
 * If an app ever adds internet, analytics, ads, crash reporting or accounts,
 * this page and the Play "Data safety" form stop being true.
 *
 * Spanish only: the apps are in Spanish.
 */
export const appsPolicy = {
    updated: '2026-12-10',
    doctitle: 'Privacidad de las apps — Bidiex',
    title: 'Política de privacidad de las apps',
    lead: 'CarCopilot, MoneyControl, Block y NoWaste guardan tus datos en tu teléfono. No tienen cuentas ni anuncios, y no nos envían nada.',
    updatedText: 'Última actualización: 10 de diciembre de 2026',
    intro: 'Esta política cubre las apps de Bidiex para Android, las descargues de Google Play o de bidiex.agency. Lo que envías en los formularios de este sitio lo cubre la Política de Tratamiento de Datos Personales.',
    sections: [
        {
            id: 'resumen',
            title: 'En resumen',
            list: [
                'Bidiex no recopila, no recibe y no vende datos de las apps. No tenemos servidores que los reciban.',
                'No hay cuentas, ni registro, ni anuncios, ni herramientas de analítica o seguimiento.',
                'Lo que escribes en una app se queda en tu teléfono. Solo sale si tú lo exportas, lo compartes o, en MoneyControl, lo sincronizas con tu propio computador.',
                'CarCopilot, Block y NoWaste ni siquiera tienen permiso para usar internet.',
            ],
        },
        {
            id: 'responsable',
            title: 'Quiénes somos',
            body: [
                'Las apps las hace Bidiex, estudio de software con operación en Colombia. Para cualquier pregunta sobre esta política escríbenos a soportebidiex@gmail.com.',
            ],
        },
        {
            id: 'carcopilot',
            title: 'CarCopilot',
            body: [
                'Lleva los gastos de tus vehículos: tanqueos, cargas, mantenimientos, documentos (SOAT, tecnomecánica, impuesto) y otros gastos. Todo se guarda en una base de datos dentro de la app.',
            ],
            list: [
                'Foto del recibo: si decides leer un recibo, la cámara o la galería te deja escoger una foto y la app lee el texto en el teléfono. La foto no se envía a ningún lado.',
                'Notificaciones: para avisarte de vencimientos y mantenimientos.',
                'Huella o PIN: si activas el bloqueo, Android verifica tu huella; la app nunca la ve.',
                'Copia automática: si la activas, la app guarda una copia en la carpeta de tu teléfono que tú elijas.',
            ],
        },
        {
            id: 'moneycontrol',
            title: 'MoneyControl',
            body: [
                'Lleva tus ingresos, gastos, tarjetas y deudas por quincena. Todo se guarda en una base de datos dentro de la app.',
            ],
            list: [
                'Sincronizar con tu PC (opcional): la app se conecta, por la red Wi-Fi de tu casa, al programa de MoneyControl en tu propio computador. Solo acepta direcciones de la red local, los datos viajan cifrados y no pasan por internet ni por Bidiex.',
                'Cámara: solo para leer el código QR que muestra tu computador al emparejarlos.',
                'Notificaciones: recordatorios de pagos, cuotas y quincenas.',
                'Huella o PIN: si activas el bloqueo, Android verifica tu huella; la app nunca la ve.',
            ],
        },
        {
            id: 'block',
            title: 'Block',
            body: [
                'Filtra las llamadas que no quieres recibir con el sistema de filtrado de llamadas de Android. Guarda en el teléfono tus listas de números bloqueados y permitidos y el historial de las llamadas que bloqueó (número, hora y motivo).',
            ],
            list: [
                'Contactos: para saber si quien llama está en tu agenda y no bloquearlo. La app consulta el número en el momento; no copia ni envía tu agenda.',
                'Notificaciones: avisos de llamadas bloqueadas y un resumen del día.',
                'Block no lee tu registro de llamadas ni tus mensajes.',
            ],
        },
        {
            id: 'nowaste',
            title: 'NoWaste',
            body: [
                'Te ayuda a liberar espacio encontrando fotos y videos que sobran: capturas de pantalla viejas, fotos borrosas, lo que llega por WhatsApp y similares.',
            ],
            list: [
                'Fotos y videos: para analizarlos hace falta leerlos. El análisis ocurre en el teléfono (incluida la lectura de texto y códigos QR en capturas) y nada se envía a ningún lado.',
                'Borrar: la app nunca borra por su cuenta. Android te pide confirmar cada vez, y lo que mandas a la papelera se puede recuperar durante un tiempo.',
                'Notificaciones: el aviso de progreso de un escaneo largo y el recordatorio de revisar lo encontrado.',
            ],
        },
        {
            id: 'copias',
            title: 'Copias de seguridad',
            body: [
                'Las apps desactivan la copia automática de Android, así que tus datos no se suben a tu cuenta de Google por esta vía. La única copia es la que tú exportas desde Ajustes: un archivo que queda donde lo guardes (tu teléfono, una memoria, tu nube) y que controlas tú.',
            ],
        },
        {
            id: 'terceros',
            title: 'Servicios de terceros',
            list: [
                'Google Play: si descargas una app desde Google Play, Google trata los datos de tu cuenta y de la descarga según su propia política de privacidad.',
                'Google Play services: en CarCopilot y NoWaste, el modelo que lee texto en las fotos lo descarga Google Play services. La lectura se hace en el teléfono y las apps no pueden enviar nada porque no tienen permiso de internet.',
                'bidiex.agency: algunas apps muestran a veces un mensaje con un enlace a nuestro sitio. Solo se abre si lo tocas; lo que hagas allí lo cubre la política del sitio.',
                'Compartir: si compartes una app o un dato, se envía por la app que tú escojas (WhatsApp, correo, etc.).',
            ],
        },
        {
            id: 'menores',
            title: 'Menores de edad',
            body: [
                'Las apps no están dirigidas a menores de 13 años y no recogen datos de nadie, incluidos ellos.',
            ],
        },
        {
            id: 'borrar',
            title: 'Cómo borrar tus datos',
            body: [
                'Como tus datos no salen de tu teléfono, tú los controlas: puedes borrarlos desde cada app, desde Ajustes de Android › Apps › la app › Almacenamiento › Borrar datos, o desinstalando la app. Nosotros no tenemos ninguna copia que borrar. Las copias que hayas exportado se borran como cualquier otro archivo.',
            ],
        },
        {
            id: 'cambios',
            title: 'Cambios a esta política',
            body: [
                'Si una app cambia lo que hace con los datos, actualizaremos esta página antes de publicar esa versión y cambiaremos la fecha de arriba.',
            ],
        },
    ],
};

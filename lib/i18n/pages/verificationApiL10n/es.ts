import type { VerificationApiStrings } from '@/lib/i18n/pages/verificationApiStrings'

// Spanish additions to the email verification API page (December 2026 update).
// Merged over the es block in verificationApiStrings.ts. English source: the en block there.
// faqs replaces the whole array of the es block.
export const l10n: Partial<VerificationApiStrings> = {
  platformsTitle: 'API de verificación de correo para plataformas y proveedores de datos',
  platformsIntro:
    'Algunos equipos envían millones de direcciones mediante la API: proveedores de datos B2B, bases de datos de leads, plataformas SaaS y agencias que verifican listas para sus clientes. Esto es lo que ofrece la API para verificar correos con ese volumen.',
  platformsCards: [
    {
      title: 'Trabajos por lotes a gran volumen',
      body: 'Un trabajo por lotes admite hasta 50.000 direcciones. Una clave de API estándar puede crear 30 trabajos por lotes cada 15 minutos, es decir, hasta 1,5 millones de direcciones en cada ventana de 15 minutos.',
    },
    {
      title: 'Límites de uso más altos si los solicitas',
      body: 'El límite general es de 300 solicitudes cada 15 minutos por cuenta. Para las cuentas de gran volumen, subimos este límite en tu cuenta. Tu código no cambia.',
    },
    {
      title: 'Verifica los datos antes de venderlos',
      body: 'Los proveedores de datos pueden verificar los registros antes de cada entrega o actualización. Los contactos catch-all y los que están detrás de gateways obtienen un resultado válido o no válido, así que los compradores no reciben muchas filas arriesgadas.',
    },
    {
      title: 'Verificación dentro de tu producto',
      body: 'Las plataformas SaaS pueden llamar a la API de comprobación de correo desde su backend cuando los usuarios importan contactos o se registran. Cada resultado llega en JSON con un estado, una puntuación e indicadores.',
    },
    {
      title: 'Precios por volumen',
      body: 'Un paquete de 1.000.000 de créditos cuesta 680 $. Con el plan anual, el mismo volumen mensual cuesta 408 $ al mes. Por encima de 1 millón de créditos al mes, te damos un precio personalizado.',
    },
    {
      title: 'Reventa y marca blanca con acuerdo previo',
      body: 'Nuestras condiciones no permiten revender la verificación sin permiso. Si quieres revenderla u ofrecerla con tu propia marca, contáctanos primero y acordamos las condiciones.',
    },
  ],
  platformsNote: 'Consigue precios por volumen, límites más altos y un grupo de IP de verificación dedicado en la página de [verificación de correo empresarial](/enterprise).',

  faqs: [
    {
      q: '¿Hay una API de verificación de correo gratis?',
      a: 'Sí. Cada cuenta nueva recibe 1.000 créditos gratis al registrarse, sin tarjeta de crédito. Puedes generar una clave de API en tu panel de desarrollador y empezar a enviar solicitudes de verificación de inmediato. Los créditos gratis no caducan y dan acceso completo a todos los endpoints, incluidas la comprobación completa del buzón y la resolución catch-all a fondo.',
    },
    {
      q: '¿Cómo comprueba la API una dirección sin enviar un correo?',
      a: 'La API comprueba si el buzón existe. Hace consultas DNS y MX, se conecta al servidor de correo de destino y comprueba si ese buzón existe y puede recibir correo. La conexión se cierra de forma limpia antes de transmitir ningún mensaje, así que el destinatario nunca recibe un correo.',
    },
    {
      q: '¿Cómo se tratan las direcciones catch-all?',
      a: 'En los dominios catch-all, un servidor de correo normal responde que cualquier dirección es aceptable, y por eso las herramientas habituales devuelven "arriesgado" o "desconocido". Giggal comprueba si el buzón existe y devuelve un resultado válido o no válido con un catch_all_score de 0 a 100, para que no descartes contactos reales.',
    },
    {
      q: '¿Qué significa "desconocido" y me lo cobran?',
      a: 'El estado "desconocido" aparece cuando el servidor de correo de destino no da una respuesta clara dentro de nuestro tiempo límite, normalmente por un greylisting agresivo o por caídas temporales del servidor. Nunca pagas por respuestas no concluyentes: los créditos de cualquier verificación con estado desconocido se devuelven automáticamente al saldo de tu cuenta.',
    },
    {
      q: '¿Cuántos correos puedo verificar por solicitud?',
      a: 'Las solicitudes de verificación individual comprueban un correo por llamada, de forma síncrona y con una respuesta JSON directa. Para verificar listas, nuestro endpoint masivo acepta hasta 50.000 direcciones de correo por trabajo, de forma asíncrona. Puedes seguir el progreso consultando el trabajo y obtener los resultados paginados cuando termina el proceso.',
    },
    {
      q: '¿La API de verificación de correo puede procesar millones de correos?',
      a: 'Sí. Envíalos en trabajos por lotes de hasta 50.000 direcciones cada uno. Una clave de API estándar puede crear 30 trabajos por lotes cada 15 minutos. Para volúmenes mayores o constantes, subimos el límite de uso de tu cuenta y te damos un precio por volumen.',
    },
    {
      q: '¿Puedo verificar correos desde Claude, ChatGPT o Cursor?',
      a: 'Sí. Giggal.ai aloja un servidor MCP (Model Context Protocol) remoto oficial en https://mcp.giggal.ai/mcp. Claude y ChatGPT se conectan al servidor alojado mediante OAuth, sin clave de API. Para flujos locales de desarrollo en Cursor, VS Code y otros clientes, puedes configurar el servidor local giggal-mcp con tu clave de API y verificar direcciones desde tu editor.',
    },
    {
      q: '¿Qué diferencia hay entre una API de verificación de correo y una API de validación de correo?',
      a: 'Una API de verificación de correo comprueba si un buzón existe: habla directamente con los servidores de correo de destino, revisa los registros DNS y resuelve las direcciones catch-all en listas de ventas y bases de datos de clientes. Una API de validación de correo se centra en comprobaciones en tiempo real en los formularios de registro: revisa el formato, detecta dominios desechables y bloquea cuentas falsas al enviar el formulario. Si necesitas proteger formularios, mira nuestra API de validación de correo.',
    },
    {
      q: '¿Qué debo buscar en una API de verificación de correo?',
      a: 'Busca tres cosas: una resolución catch-all real, para no perder hasta el 30 % de tus contactos B2B en el grupo de "arriesgados"; una facturación clara que reembolse automáticamente los resultados desconocidos; y un precio claro por verificación, sin cuotas recurrentes ocultas ni mínimos mensuales.',
    },
  ],
}

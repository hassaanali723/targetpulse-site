import type { EnterpriseStrings } from './types'

// Spanish. Translated from en.ts, which is the binding source.
export const es: EnterpriseStrings = {
  metaTitle: 'Verificación de correo empresarial a gran volumen | Giggal.ai',
  description:
    'Verificación de correo empresarial para agencias, proveedores de datos y equipos de ventas. Válido o no válido en catch-all y SEG, con precios por volumen.',
  ogTitle: 'Verificación de correo empresarial a gran volumen | Giggal.ai',
  ogAlt: 'Verificación de correo empresarial de Giggal.ai',
  crumb: 'Empresas',

  h1Lead: 'Verificación de correo empresarial para',
  h1Highlight: 'listas de gran volumen',
  heroIntro:
    'Giggal.ai verifica listas B2B grandes para agencias, proveedores de datos, plataformas SaaS y equipos de ventas. La mayoría de los verificadores marcan las direcciones catch-all como arriesgadas y las direcciones detrás de un gateway de seguridad de correo como desconocidas. Giggal devuelve válido o no válido en los dos casos, a 1 crédito por dirección.',
  ctaQuote: 'Pide un presupuesto por volumen',
  ctaFree: 'Prueba 1.000 correos gratis',
  heroChecks: [
    '98,5 % de precisión en listas de empresas',
    '15 gateways de seguridad de correo detectados',
    '1 crédito por dirección, catch-all incluido',
    'Los créditos no caducan',
  ],

  teamsTitle: 'Quién usa la verificación de correo de gran volumen',
  teamsIntro: 'Los planes por volumen de Giggal.ai están pensados para cuatro tipos de equipos. Cada uno verifica listas grandes con regularidad.',
  teams: [
    {
      title: 'Agencias de generación de leads y de cold email',
      body: 'Limpias listas para muchos clientes cada semana. Verifica la lista de cada cliente antes de que llegue a un dominio de envío, para que una lista mala no dañe ese dominio. Los créditos no caducan, así que un mes con poco trabajo no te cuesta nada.',
    },
    {
      title: 'Proveedores de datos B2B y bases de datos de leads',
      body: 'Tus clientes juzgan tus datos por su tasa de rebote. Verifica los registros antes de venderlos o actualizarlos. La API acepta trabajos por lotes de hasta 50.000 direcciones cada uno.',
    },
    {
      title: 'Plataformas SaaS',
      body: 'Comprueba direcciones en el registro o dentro de tu propio producto con la API REST. Cada llamada devuelve un estado, una puntuación de 0 a 100 e indicadores del buzón en una sola respuesta JSON.',
    },
    {
      title: 'Equipos de ventas y marketing con CRM grandes',
      body: 'Mantén exactos los datos de una base de contactos grande. Verifica los contactos de HubSpot directamente, o conecta Salesforce y otras herramientas mediante Zapier o n8n.',
    },
  ],

  whyTitle: 'Por qué importan los resultados catch-all y SEG con grandes volúmenes',
  whyParas: [
    'Un verificador estándar pregunta al servidor de correo del destinatario si un buzón existe. Un dominio catch-all responde que sí a cualquier dirección, real o falsa. Un gateway de seguridad de correo, como Proofpoint, Mimecast o Barracuda, acepta todas las direcciones en la entrada y filtra el correo después.',
    'Por eso la mayoría de los verificadores marcan las direcciones catch-all como arriesgadas o accept-all, y las direcciones detrás de un gateway como desconocidas. En una lista B2B, a menudo son direcciones de empresa, los contactos que más buscan los equipos de ventas.',
    'Con una lista pequeña, puedes comprobar estos contactos a mano. Con un millón de contactos, tienes dos malas opciones. Puedes enviarles correo y arriesgarte a rebotes duros, o borrarlos y perder compradores reales.',
    'Giggal.ai también comprueba estas direcciones y devuelve válido o no válido. Lee cómo funciona la [verificación catch-all](/catch-all-verification) y la verificación de [direcciones detrás de gateways de seguridad de correo](/seg-email-verification).',
  ],

  pricingTitle: 'Precios de la verificación de correo empresarial por volumen',
  pricingIntro:
    'Estos precios salen de nuestra lista de precios pública. Los planes mensuales tienen un {monthlyPct} % de descuento sobre el precio del paquete. Los planes anuales tienen un {yearlyPct} % de descuento, y los créditos de los 12 meses se añaden de una vez.',
  pricingCols: ['Créditos al mes', 'Paquete único', 'Plan mensual', 'Plan anual, por mes', 'Plan anual, costo por 1.000 correos'],
  customRowLabel: 'Más de 1.000.000',
  customRowText: 'Plan personalizado.',
  customRowLink: 'Pide un presupuesto por volumen',
  pricingNote: 'Precios en dólares estadounidenses. Todos los planes incluyen la verificación catch-all y SEG. Mira todos los paquetes en la [página de precios](/pricing).',

  includedTitle: 'Qué reciben las cuentas de gran volumen',
  includedIntro: 'Todas las funciones están disponibles en todos los planes. Las cuentas grandes reciben además volumen personalizado, límites más altos y un grupo de IP dedicado.',
  included: [
    {
      title: 'Volumen de créditos personalizado',
      body: 'Planes por encima de la lista de precios pública, ajustados a tu volumen mensual. Dinos el volumen y te damos un precio.',
    },
    {
      title: 'Grupo de IP de verificación dedicado',
      body: 'Las cuentas de gran volumen pueden tener un grupo propio de direcciones IP de verificación, que configuramos si lo solicitas.',
    },
    {
      title: 'Límites de uso de la API más altos',
      body: 'Una clave de API estándar permite 300 solicitudes cada 15 minutos. Para las cuentas de gran volumen, subimos este límite en tu cuenta para que se ajuste a tu tráfico.',
    },
    {
      title: 'Integraciones',
      body: 'Una integración directa con HubSpot, Zapier, n8n y un servidor MCP para Claude, ChatGPT, Cursor y VS Code.',
    },
    {
      title: 'Los créditos no caducan',
      body: 'Los créditos se quedan en tu cuenta hasta que los usas, en todos los planes. Compra una vez y úsalos durante meses o años.',
    },
    {
      title: 'Más archivos masivos a la vez',
      body: 'Una cuenta estándar puede poner en cola 2 archivos masivos a la vez en la app. Las cuentas de gran volumen pueden procesar más archivos en paralelo. Cada archivo admite hasta 50.000 direcciones.',
    },
  ],
  apiNote: '¿Quieres integrar la verificación en tu propio producto? Lee la página de la [API de verificación de correo](/email-verification-api).',

  stepsTitle: 'Cómo verificar una lista de correo grande con Giggal.ai',
  steps: [
    {
      title: 'Prueba con tus propios datos',
      body: 'Crea una cuenta y recibe 1.000 créditos gratis sin tarjeta. Verifica una muestra de tu lista real, con los contactos catch-all incluidos.',
    },
    {
      title: 'Sube o conecta',
      body: 'Sube archivos CSV o Excel, envía trabajos por lotes mediante la API o verifica contactos dentro de HubSpot.',
    },
    {
      title: 'Lee los resultados',
      body: 'Cada fila recibe un resultado válido o no válido, además de indicadores para las direcciones catch-all, desechables, de rol y de correo gratuito.',
    },
    {
      title: 'Exporta o sincroniza',
      body: 'Descarga CSV, Excel o JSON, o lee los resultados en las propiedades de contacto de Giggal en HubSpot.',
    },
  ],

  dataTitle: 'Cómo tratamos tus datos',
  dataIntro: 'Los grandes compradores suelen preguntar cómo se tratan sus listas antes de firmar. Esto es lo que se aplica hoy a todas las cuentas.',
  dataItems: [
    'Giggal.ai está gestionado por TargetPulse Ltd. Nuestra política de privacidad establece la base jurídica del tratamiento según el RGPD.',
    'Los datos se cifran en tránsito y en reposo.',
    'Los pagos con tarjeta se procesan con Stripe. No guardamos los datos de las tarjetas.',
    'Conservamos los datos personales solo el tiempo que lo requieren los fines descritos en la política de privacidad. Después los borramos o los anonimizamos.',
    'Si tu equipo de seguridad tiene un cuestionario, envíalo con el formulario de presupuesto de abajo.',
  ],
  dataNote: 'Todos los detalles están en la [política de privacidad](/privacy-policy).',

  quoteTitle: 'Pide un presupuesto para tu volumen de correos',
  quoteIntro: 'Dinos cuántos correos verificas cada mes y cómo trabajas. Te respondemos por correo con un plan y un precio.',
  quoteItems: [
    'Precios personalizados por encima de 1 millón de créditos al mes',
    'Límites de API más altos y más archivos masivos a la vez',
    'Grupo de IP de verificación dedicado, si lo solicitas',
    'Una configuración para archivos masivos, la API o HubSpot',
    'Respuestas para tu equipo de seguridad',
  ],

  faqTitle: 'Preguntas sobre la verificación de correo empresarial',
  faqs: [
    {
      q: '¿Qué es la verificación de correo empresarial?',
      a: 'Es la verificación de correo para volúmenes grandes y regulares, a menudo cientos de miles o millones de direcciones al mes. Suele incluir precios personalizados, acceso a la API a gran escala y un contacto directo con el proveedor.',
    },
    {
      q: '¿Cuánto cuesta la verificación de correo de gran volumen en Giggal.ai?',
      a: 'Un paquete de 1.000.000 de créditos cuesta {pay} como compra única. Con el plan anual, el mismo volumen mensual cuesta {yearMonthly} al mes, es decir, {perThousand} por cada 1.000 correos. Por encima de 1 millón de créditos al mes, te damos un precio personalizado.',
    },
    {
      q: '¿Las direcciones catch-all y las protegidas por SEG cuestan más?',
      a: 'No. En la app y en las comprobaciones individuales por API, cada dirección cuesta 1 crédito, incluidas las direcciones catch-all, accept-all y protegidas por SEG. En los trabajos por lotes de la API, las direcciones catch-all se comprueban en un segundo trabajo, a 1 crédito por cada dirección catch-all.',
    },
    {
      q: '¿Podemos verificar listas grandes mediante la API?',
      a: 'Sí. La API REST acepta trabajos por lotes de hasta 50.000 direcciones cada uno. Envías un trabajo con una llamada y consultas su estado hasta que termina. También están disponibles las comprobaciones individuales en tiempo real.',
    },
    {
      q: '¿Cuáles son los límites de uso de la API?',
      a: 'Una clave de API estándar permite 300 solicitudes cada 15 minutos. También puede crear 30 trabajos por lotes y hacer 600 consultas de estado de trabajos cada 15 minutos. Cada trabajo por lotes admite hasta 50.000 direcciones. Para las cuentas de gran volumen, subimos el límite de solicitudes de la cuenta para que se ajuste a tu tráfico.',
    },
    {
      q: '¿Cuántos archivos masivos podemos subir a la vez?',
      a: 'Una cuenta estándar puede poner en cola 2 archivos masivos a la vez en la app, con hasta 50.000 direcciones en cada archivo. Las cuentas de gran volumen pueden procesar más archivos a la vez. Los trabajos por lotes enviados mediante la API tienen su propio límite de 30 trabajos cada 15 minutos.',
    },
    {
      q: '¿Caducan los créditos?',
      a: 'No. Los créditos se quedan en tu cuenta hasta que los usas, en los paquetes únicos, los planes mensuales y los planes anuales.',
    },
    {
      q: '¿Podemos probar Giggal.ai antes de comprar un plan por volumen?',
      a: 'Sí. Cada cuenta nueva recibe 1.000 créditos gratis sin tarjeta, y sirven para archivos masivos. Úsalos en una muestra de tu propia lista.',
    },
    {
      q: '¿Giggal.ai ofrece un grupo de IP de verificación dedicado?',
      a: 'Sí, para cuentas de gran volumen, si lo solicitas. Menciónalo en el formulario de presupuesto y lo incluimos en tu plan.',
    },
  ],

  ctaHeadline: 'Prueba Giggal.ai primero con tu propia lista',
  ctaSupporting: '1.000 créditos gratis, sin tarjeta. Sirven para archivos masivos.',
  ctaButton: 'Empieza con 1.000 créditos gratis',

  form: {
    name: 'Nombre *',
    email: 'Correo de trabajo *',
    company: 'Empresa *',
    volume: 'Volumen mensual *',
    volumeChoose: 'Elige un rango',
    volumes: [
      'Menos de 100.000 correos al mes',
      'De 100.000 a 500.000 correos al mes',
      'De 500.000 a 1 millón de correos al mes',
      'De 1 millón a 5 millones de correos al mes',
      'Más de 5 millones de correos al mes',
    ],
    team: 'Tu equipo *',
    teamChoose: 'Elige una opción',
    teams: [
      'Agencia de generación de leads o de cold email',
      'Proveedor de datos B2B o base de datos de leads',
      'Plataforma SaaS (comprobaciones en el registro o verificación integrada)',
      'Equipo de ventas o de marketing',
      'Otro',
    ],
    verifier: 'Verificador de correo actual',
    verifierPlaceholder: 'Por ejemplo, ninguno u otra herramienta',
    tools: 'CRM o herramienta de envío',
    toolsPlaceholder: 'Por ejemplo, HubSpot o Salesforce',
    notes: '¿Qué necesitas?',
    notesPlaceholder: 'Límites de API más altos, más archivos masivos a la vez, un grupo de IP dedicado, facturación anual',
    submit: 'Solicitar un presupuesto',
    sending: 'Enviando',
    error: 'El formulario no se envió. Inténtalo de nuevo o usa la página de contacto.',
    sentTitle: 'Gracias, hemos recibido tu solicitud',
    sentBody: 'Te responderemos por correo con un plan para tu volumen. Puedes empezar a probar ahora con 1.000 créditos gratis.',
  },
}

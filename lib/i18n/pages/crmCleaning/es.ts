import type { CrmCleaningStrings } from './types'

// Spanish. Translated from en.ts, which is the binding source.
export const es: CrmCleaningStrings = {
  metaTitle: 'Limpieza de datos CRM: guía de higiene del CRM | Giggal.ai',
  description:
    'Limpieza de datos CRM en 7 pasos: busca registros erróneos, verifica cada correo, conserva los catch-all y planifica la higiene en HubSpot, Salesforce o CSV.',
  ogTitle: 'Limpieza y depuración de datos CRM: guía de higiene del CRM',
  ogAlt: 'Limpieza de datos CRM e higiene del CRM con Giggal.ai',
  crumb: 'Limpieza de datos CRM',

  softwareName: 'Giggal.ai Limpieza de datos CRM',
  softwareSubCategory: 'Limpieza de datos CRM y verificación de correo',
  softwareDescription:
    'Verifica cada dirección de correo de tu CRM. Limpia los contactos de HubSpot directamente, o los de Salesforce y otros CRM mediante CSV, Zapier o n8n. Las direcciones catch-all reciben un resultado válido o no válido.',
  softwareFeatures: [
    'Integración directa con HubSpot que escribe los resultados en cinco propiedades de contacto',
    'Subida de CSV y Excel para exportaciones de Salesforce, Pipedrive y otros CRM',
    'Resultado válido o no válido en direcciones catch-all y protegidas por SEG',
    'Indicadores para direcciones desechables, de rol y de correo gratuito',
    'Zapier, n8n y API REST para comprobar los registros nuevos',
    '1.000 créditos gratis sin tarjeta',
  ],

  h1Lead: 'Limpieza de datos CRM e',
  h1Highlight: 'higiene del CRM',
  heroIntro:
    'La limpieza de datos CRM consiste en encontrar y corregir los registros erróneos de tu CRM: direcciones de correo que ya no funcionan, duplicados, formatos desordenados y campos vacíos. Esta guía muestra la limpieza completa, paso a paso. Giggal.ai se encarga de la parte del correo: verifica cada dirección en HubSpot, Salesforce o un archivo CSV, con los contactos catch-all incluidos.',
  ctaPrimary: 'Limpia gratis una exportación del CRM',
  ctaSteps: 'Ver los 7 pasos',
  heroChecks: [
    'Integración directa con HubSpot',
    'Salesforce mediante CSV, Zapier o n8n',
    'Los contactos catch-all reciben válido o no válido',
    '1.000 créditos gratis, sin tarjeta',
  ],

  defTitle: '¿Qué es la limpieza de datos CRM?',
  defParas: [
    'La limpieza de datos CRM es el proceso de encontrar en tu CRM los registros erróneos, desactualizados, duplicados o incompletos, y después corregirlos o eliminarlos. También se le llama limpieza del CRM, saneamiento de datos del CRM o depuración de datos del CRM.',
    'Una depuración de datos del CRM suele ser un proyecto único, como limpiar la base de datos antes de una migración o de una gran campaña. La higiene del CRM es la rutina que viene después. Evita que entren datos erróneos nuevos y revisa los registros antiguos según un calendario.',
    'La limpieza no es lo mismo que el enriquecimiento de datos. La limpieza corrige o elimina los datos erróneos. El enriquecimiento añade los datos que faltan, como el cargo o el tamaño de la empresa. La mayoría de los equipos necesitan las dos cosas, en ese orden: primero limpiar y después enriquecer los registros que vale la pena conservar.',
    'Los datos del CRM se deterioran por sí solos. Las personas cambian de trabajo, las empresas cierran o cambian de marca, y los formularios recogen errores de escritura. Un registro que era correcto el año pasado puede rebotar hoy, aunque nadie lo haya tocado.',
  ],

  badTitle: 'Los 6 tipos de datos erróneos en un CRM',
  badIntro: 'Cada uno necesita una solución distinta. Giggal.ai resuelve los tres problemas de correo. Los otros tres se corrigen dentro de tu CRM.',
  badBadgeGiggal: 'Giggal comprueba esto',
  badBadgeCrm: 'Corrígelo en tu CRM',
  bad: [
    {
      title: 'Direcciones de correo no válidas',
      body: 'Errores de escritura, direcciones inventadas y dominios sin servidor de correo. Cada envío a ellas es un rebote duro.',
      fix: 'La verificación de correo las encuentra.',
    },
    {
      title: 'Contactos que dejaron la empresa',
      body: 'Cuando una persona se va, la empresa suele cerrar su buzón. El registro parece correcto en tu CRM, pero la dirección ahora rebota.',
      fix: 'La verificación de correo encuentra los buzones cerrados.',
    },
    {
      title: 'Contactos catch-all y detrás de gateways sin un estado claro',
      body: 'La mayoría de los verificadores marcan las direcciones catch-all como arriesgadas o accept-all, y las direcciones detrás de un gateway de seguridad de correo como desconocidas. Entonces los equipos tienen que adivinar.',
      fix: 'Giggal devuelve válido o no válido en los dos casos.',
    },
    {
      title: 'Registros duplicados',
      body: 'La misma persona guardada dos veces, a menudo por un formulario y por una importación de lista. Los duplicados dividen el historial de actividad e inflan el número de contactos.',
      fix: 'Fusiónalos con la herramienta de duplicados de tu CRM.',
    },
    {
      title: 'Formatos incoherentes',
      body: 'Un mismo país escrito de tres formas, teléfonos con y sin prefijo, cargos en texto libre. Los filtros y los informes pasan por alto algunos registros.',
      fix: 'Define listas de selección y corrige los valores en tu CRM.',
    },
    {
      title: 'Campos que faltan',
      body: 'Sin empresa, sin cargo o sin etapa del ciclo de vida. Estos registros no se pueden asignar, puntuar ni segmentar.',
      fix: 'Haz obligatorios los campos clave, o enriquécelos.',
    },
  ],

  stepsTitle: 'Cómo limpiar los datos del CRM en 7 pasos',
  stepsIntro:
    'El orden importa. Fusiona los duplicados antes de verificar, para no pagar dos veces por comprobar la misma dirección. Verifica antes de enriquecer, para no pagar por enriquecer contactos muertos.',
  steps: [
    {
      title: '1. Exporta una copia de seguridad',
      body: 'Exporta todos los contactos, leads y cuentas antes de cambiar nada. Si una fusión o una importación sale mal, puedes restaurar los valores anteriores.',
    },
    {
      title: '2. Escribe tus reglas',
      body: 'Decide qué cuenta como duplicado, qué campos debe tener cada registro y qué pasa con las direcciones no válidas. Escríbelo en un documento breve para que ventas, marketing y operaciones sigan las mismas reglas.',
    },
    {
      title: '3. Fusiona los registros duplicados',
      body: 'Usa la herramienta de duplicados integrada en tu CRM. HubSpot tiene una herramienta de gestión de duplicados (duplicate management tool), y Salesforce usa reglas de coincidencia y reglas de duplicados. Conserva el registro con más historial de actividad.',
    },
    {
      title: '4. Corrige los formatos',
      body: 'Elige un formato para países, estados, números de teléfono y nombres de empresa. Convierte los campos de texto libre en listas de selección cuando puedas, para que los registros nuevos sigan el formato.',
    },
    {
      title: '5. Verifica cada dirección de correo',
      body: 'Este es el paso que protege tu dominio de envío. En HubSpot, conecta la [integración de Giggal.ai con HubSpot](/integrations/hubspot), elige una lista y verifícala. El resultado se escribe en cinco propiedades de Giggal en cada contacto. Para Salesforce, Pipedrive o cualquier otro CRM, exporta un archivo CSV y súbelo al [verificador masivo de correo](/bulk-email-verifier). Cada archivo admite hasta 50.000 direcciones.',
    },
    {
      title: '6. Actúa según los resultados',
      body: 'Excluye de tus envíos las direcciones no válidas, o márcalas como contactos que no son de marketing (non-marketing). No borres un registro que tenga negocios, llamadas o notas. Conserva los contactos catch-all que se comprobaron como válidos. La tabla de abajo muestra qué hacer con cada resultado.',
    },
    {
      title: '7. Evita que entren datos erróneos nuevos',
      body: 'Comprueba cada dirección nueva cuando entra en el CRM. Conecta tus formularios e importaciones de listas a la [API de verificación de correo](/email-verification-api), o usa Zapier o n8n si no programas. Después sigue el calendario que aparece más abajo en esta página.',
    },
  ],

  resultsTitle: 'Qué hacer en tu CRM con cada resultado de correo',
  resultsIntro: 'Giggal.ai da a cada dirección un resultado válido o no válido, además de indicadores del tipo de dirección.',
  resultsCols: ['Resultado', 'Qué significa', 'Qué hacer en el CRM'],
  resultRows: [
    ['Válido', 'El buzón existe y acepta correo.', 'Conserva el contacto. Puedes enviarle correo sin riesgo.'],
    ['No válido', 'El buzón o el dominio no existe.', 'Deja de enviarle correo. Exclúyelo de tus envíos o márcalo como contacto que no es de marketing. Conserva el registro si tiene historial de negocios.'],
    ['Catch-all, comprobado como válido', 'El dominio acepta todo el correo, y Giggal confirmó que este buzón existe.', 'Consérvalo. La mayoría de las herramientas lo habrían marcado como arriesgado.'],
    ['Catch-all, comprobado como no válido', 'El dominio acepta todo el correo, pero este buzón no existe.', 'Trátalo como no válido.'],
    ['Desechable', 'Un servicio de buzones temporales. La dirección dejará de funcionar pronto.', 'No la uses para el seguimiento de ventas. Pide un correo de trabajo.'],
    ['De rol', 'Un buzón compartido como info@ o sales@, no una persona.', 'Consérvalo para soporte o facturación. Déjalo fuera de las secuencias de ventas dirigidas a una persona.'],
    ['Correo gratuito', 'Una dirección personal de Gmail, Outlook o Yahoo.', 'Consérvala, pero márcala como personal si vendes a empresas.'],
  ],
  resultsNote: 'Por qué los contactos catch-all son difíciles para otras herramientas: [la verificación catch-all explicada](/catch-all-verification).',

  scheduleTitle: 'Un calendario de higiene del CRM que puedes seguir',
  scheduleIntro: 'Una limpieza única no dura. Estas seis tareas mantienen limpio el CRM después.',
  scheduleCols: ['Tarea', 'Frecuencia', 'Herramienta'],
  scheduleRows: [
    ['Verifica cada lead nuevo cuando entra en el CRM', 'Cada registro nuevo', 'API de Giggal, Zapier o n8n en tus formularios e importaciones'],
    ['Verifica un segmento antes de enviarle correo', 'Antes de cada campaña o secuencia', 'Integración con HubSpot o subida de CSV'],
    ['Verifica toda la base de datos', 'Cada trimestre (nuestra sugerencia)', 'Integración con HubSpot o subida de CSV'],
    ['Fusiona los registros duplicados', 'Cada mes', 'La herramienta de duplicados de tu CRM'],
    ['Revisa los registros sin campos clave', 'Cada mes', 'Un informe o una vista guardada del CRM'],
    ['Excluye de tus envíos las direcciones con rebote duro', 'Después de cada envío', 'Tu CRM o tu plataforma de correo'],
  ],

  crmsTitle: 'Limpieza de datos CRM en HubSpot, Salesforce y otros CRM',
  crms: [
    {
      title: 'HubSpot',
      paras: [
        'Conecta Giggal.ai una vez, elige todos los contactos (All contacts) o una lista, y verifícala. Cada contacto recibe cinco propiedades de Giggal, como Giggal email status y Giggal verified at. Úsalas en filtros y en listas activas (active lists).',
        'Dos reglas de HubSpot hacen que valga la pena. En los planes de pago de Marketing Hub, pagas por los contactos de marketing (marketing contacts), así que marcar las direcciones no válidas como contactos que no son de marketing te ahorra dinero. La base de conocimientos de HubSpot también dice que una tasa de rebote duro del 5 % en un mes puede llevar a la suspensión de los correos de marketing.',
      ],
    },
    {
      title: 'Salesforce',
      paras: [
        'Ejecuta un informe de contactos o leads y expórtalo como CSV. Sube el archivo a Giggal.ai y después importa de nuevo la columna de resultados, por ejemplo con el asistente de importación de datos (Data Import Wizard). Crea una vista de lista que oculte las direcciones no válidas.',
        'Para comprobar los leads nuevos a medida que llegan, conecta Salesforce a Giggal.ai mediante Zapier o n8n.',
      ],
    },
    {
      title: 'Pipedrive, Zoho y otros CRM',
      paras: [
        'Sirve cualquier CRM que exporte CSV. Exporta, sube el archivo, descarga los resultados en CSV, Excel o JSON e importa de nuevo el campo de resultado.',
        'Para comprobaciones continuas, la [integración con Zapier](/integrations/zapier) conecta Giggal.ai con Pipedrive y muchas otras apps.',
      ],
    },
  ],

  servicesTitle: '¿Servicios o software de limpieza de datos CRM?',
  servicesParas: [
    'Puedes limpiar los datos del CRM de dos formas. Un servicio o una empresa de limpieza de datos CRM hace el trabajo por ti, normalmente como un proyecto de pago. El software permite que tu propio equipo lo haga y lo repita cuando lo necesite.',
    'Un servicio tiene sentido para una limpieza única que exige muchas decisiones manuales, como unir dos CRM después de la fusión de dos empresas. El software tiene sentido para la higiene, porque las comprobaciones se repiten cada mes y en cada campaña.',
    'Giggal.ai es software para la parte de correo de este trabajo. Para bases de datos grandes, con cientos de miles o millones de contactos, consulta nuestros planes de [verificación de correo empresarial](/enterprise). Incluyen precios por volumen, límites de API más altos y ayuda con la configuración.',
  ],

  faqTitle: 'Preguntas sobre la limpieza de datos CRM',
  faqs: [
    {
      q: '¿Qué es la higiene del CRM?',
      a: 'La higiene del CRM es el hábito continuo de mantener los registros del CRM exactos y completos. Incluye comprobar direcciones de correo, fusionar duplicados, corregir formatos y rellenar los campos clave. Es una rutina que se repite, no un proyecto único.',
    },
    {
      q: '¿Qué diferencia hay entre la limpieza de datos CRM y la depuración de datos del CRM?',
      a: 'Significan casi lo mismo. La limpieza de datos CRM es el proceso de encontrar y corregir registros erróneos. Una depuración de datos del CRM suele ser un proyecto para limpiar toda la base de datos de una vez. La higiene del CRM es la rutina que la mantiene limpia después.',
    },
    {
      q: '¿Cada cuánto debemos limpiar los datos del CRM?',
      a: 'Verifica los registros nuevos cuando entran en el CRM y comprueba cada segmento antes de enviarle correo. Después, verifica toda la base de datos de forma periódica. Sugerimos hacerlo cada trimestre para un equipo de ventas B2B activo.',
    },
    {
      q: '¿La limpieza de datos CRM puede reducir nuestra factura de HubSpot?',
      a: 'Sí, puede. En los planes de pago de Marketing Hub, HubSpot factura por los contactos de marketing, que son los contactos a los que envías correos de marketing. HubSpot te permite guardar gratis los contactos que no son de marketing, hasta 15 millones de contactos en total. Cuando marcas las direcciones no válidas como contactos que no son de marketing, dejas de pagar por ellas.',
    },
    {
      q: '¿Giggal.ai fusiona registros duplicados del CRM?',
      a: 'No. Giggal.ai verifica direcciones de correo. Cuando subes un archivo, elimina las direcciones de correo duplicadas dentro de ese archivo antes de comprobarlas. La fusión de registros de contacto duplicados se hace en tu CRM, con su propia herramienta de duplicados.',
    },
    {
      q: '¿Giggal.ai borra contactos de nuestro CRM?',
      a: 'No. Giggal.ai nunca crea ni borra contactos. En HubSpot, escribe el resultado en cinco propiedades de Giggal en cada contacto. Tú decides qué hacer con cada resultado.',
    },
    {
      q: '¿Cómo limpiamos los datos de Salesforce con Giggal.ai?',
      a: 'Exporta tus contactos o leads como archivo CSV y súbelo a Giggal.ai. Después importa de nuevo la columna de resultados en Salesforce, por ejemplo con el asistente de importación de datos (Data Import Wizard), y filtra por ella. Para comprobar los leads nuevos a medida que llegan, conecta Salesforce mediante Zapier o n8n.',
    },
    {
      q: '¿Giggal.ai ofrece servicios de limpieza de datos CRM para bases de datos grandes?',
      a: 'Giggal.ai es software, y tú mismo haces la limpieza. Para bases de datos con cientos de miles o millones de contactos, ofrecemos precios por volumen, límites más altos y ayuda para configurar la limpieza. Pregúntanos en la página para empresas.',
    },
  ],

  ctaHeadline: 'Limpia gratis un segmento de tu CRM',
  ctaSupporting: 'Sube una exportación de HubSpot o Salesforce con 1.000 créditos gratis. Sin tarjeta.',
  ctaButton: 'Empieza la limpieza de tu CRM',
}

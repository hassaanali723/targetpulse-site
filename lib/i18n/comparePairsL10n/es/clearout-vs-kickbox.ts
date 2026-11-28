// es clearout-vs-kickbox. Translated from lib/comparePairs/batch3C.ts (2026-11-28).
import type { CompareL10nContent } from '@/lib/i18n/comparePairsL10n/types'

const content: CompareL10nContent | null = {
  metaTitle: 'Clearout vs Kickbox: precios y catch-all | Giggal.ai',
  metaDescription:
    'Clearout vs Kickbox: precios con 10.000, 100.000 y 1.000.000 de correos, estado catch-all, créditos gratis, caducidad y herramientas extra. También Giggal.ai.',
  ogTitle: 'Clearout vs Kickbox: suite de verificación o API para desarrolladores',
  intro:
    'Clearout es un verificador de correo que incluye un buscador de correos y validación de números de teléfono. Kickbox es un verificador puro construido en torno a una API para desarrolladores y su puntuación Sendex. Los dos venden créditos que se compran una vez, no un plan mensual. Esta página de Clearout vs Kickbox compara los precios, los resultados catch-all, los créditos gratis y las herramientas extra de cada uno.',
  giggalTop:
    'Clearout devuelve un estado Catch-All y Kickbox activa un indicador accept_all, y ninguno anuncia verificación detrás de gateways. Giggal.ai devuelve entregable o no entregable en esas direcciones y verifica detrás de 15 gateways identificados por su nombre, desde 9,90 $ por 10.000.',
  sections: [
    {
      heading: 'Clearout añade búsqueda y verificación de teléfonos, Kickbox se queda en la verificación',
      paragraphs: [
        'Clearout cubre más que la verificación de correos. También incluye un buscador de correos y validación de números de teléfono. Tiene una lista de integraciones amplia y una API bien documentada.',
        'Kickbox es un verificador puro. Comprueba direcciones mediante una API en tiempo real con buena documentación, y añade una puntuación de entregabilidad Sendex.',
        'Clearout declara un 99% de precisión y ofrece reverificación gratis. Esa cifra es del propio proveedor. Kickbox no indica ninguna cifra de precisión.',
      ],
    },
    {
      heading: 'Cómo informan Clearout y Kickbox de las direcciones catch-all',
      paragraphs: [
        'En un dominio catch-all, el servidor acepta cualquier dirección. Una verificación simple no puede saber si existe el buzón con ese nombre.',
        'Clearout devuelve cuatro estados: Valid, Invalid, Catch-All y Unknown. Los resultados Catch-All se marcan como arriesgados, y el buzón no se confirma.',
        'Kickbox devuelve un resultado de entregabilidad junto con un campo accept_all. Cuando ese indicador está activo, el buzón no se confirma.',
        'Ninguna de las dos herramientas anuncia verificaciones detrás de secure email gateways.',
      ],
      giggalEdgeLabel: 'El catch-all en Giggal.ai.',
      giggalEdge:
        'Giggal.ai da a las direcciones catch-all un resultado entregable o no entregable, por 1 crédito cada una. También cubre 15 gateways identificados por su nombre, como Mimecast y Proofpoint.',
    },
    {
      heading: 'Precios de Clearout vs Kickbox',
      paragraphs: [
        'Clearout es pago por uso, y su tarifa baja con el volumen. Cuesta 65 $ por 10.000 correos, 400 $ por 100.000 y 1400 $ por un millón. Su primer paquete es de 5.000 correos por 40 $.',
        'Kickbox vende paquetes fijos de pago único: 70 $ por 10.000 correos, 500 $ por 100.000 y 2999 $ por 1.000.000. Un paquete de 500 correos cuesta 5 $.',
        'Ni Clearout ni Kickbox cobran los resultados Unknown.',
      ],
      giggalEdgeLabel: 'Lista de precios de Giggal.ai.',
      giggalEdge:
        'Giggal.ai cuesta 9,90 $ por 10.000 correos, 76 $ por 100.000 y 680 $ por 1.000.000. No hay suscripción ni cuota mensual.',
    },
    {
      heading: 'Clearout vs Kickbox: créditos gratis y caducidad',
      paragraphs: [
        'Clearout da 100 créditos gratis. Kickbox da 100 verificaciones gratis, así que la cantidad inicial es la misma.',
        'Los créditos de Clearout no caducan nunca y se acumulan. Kickbox no publica si sus créditos caducan.',
      ],
      giggalEdgeLabel: 'Prueba Giggal.ai gratis.',
      giggalEdge:
        'Recibes 1.000 créditos gratis sin tarjeta, y sirven para una carga masiva. Los créditos de pago tampoco caducan nunca.',
    },
    {
      heading: 'Clearout o Kickbox: cuál encaja con tu equipo',
      paragraphs: [
        'Elige Clearout si quieres búsqueda, validación de teléfonos y verificación en una sola cuenta.',
        'Elige Kickbox si tus desarrolladores van a llamar a la verificación desde tu aplicación o tu formulario de registro.',
        'Si ya tienes la lista y solo necesitas verificarla, basta con un verificador sencillo. La página de [alternativa a Kickbox](/kickbox-alternative) muestra cómo trata Giggal.ai las filas accept-all.',
      ],
    },
  ],
  faqs: [
    {
      q: '¿Es Clearout mejor que Kickbox?',
      a: 'Clearout incluye un buscador de correos y validación de teléfonos junto con la verificación. Kickbox se centra en una API para desarrolladores y en la puntuación Sendex. Con 10.000 correos, Clearout cuesta 65 $ y Kickbox cuesta 70 $.',
    },
    {
      q: '¿Cuánto cuestan Clearout y Kickbox por 1.000.000 de correos?',
      a: 'Clearout cuesta 1400 $ y Kickbox cuesta 2999 $ por un millón de correos. Giggal.ai cuesta 680 $.',
    },
    {
      q: '¿Resuelven Clearout o Kickbox los correos catch-all?',
      a: 'Ninguno confirma el buzón. Clearout devuelve un estado Catch-All marcado como arriesgado. Kickbox activa un indicador accept_all.',
    },
    {
      q: '¿Caducan los créditos de Clearout y Kickbox?',
      a: 'Los créditos de Clearout no caducan, y los que no usas se acumulan. Kickbox no ha publicado una política de caducidad. Los créditos de Giggal.ai no caducan nunca.',
    },
    {
      q: '¿Cuántos créditos gratis dan Clearout y Kickbox?',
      a: 'Clearout da 100 créditos gratis y Kickbox da 100 verificaciones gratis. Giggal.ai da 1.000.',
    },
    {
      q: '¿Puedo verificar mi lista en Giggal.ai gratis?',
      a: 'Sí. Giggal.ai da 1.000 créditos gratis sin tarjeta, y sirven para una carga masiva. Compara sus resultados catch-all con lo que devolvieron Clearout o Kickbox.',
    },
  ],
}

export default content

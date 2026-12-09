import type { ListCleaningStrings } from '@/lib/i18n/pages/listCleaningStrings'

// Spanish additions to the email list cleaning page (December 2026 update).
// Merged over the es block in listCleaningStrings.ts. English source: the en block there.
// removesRows and faqs replace the whole arrays of the es block.
export const l10n: Partial<ListCleaningStrings> = {
  largeTitle: 'Servicio de verificación de listas de correo para listas grandes',
  largeParas: [
    'Cada archivo que subes admite hasta 50.000 direcciones. Una cuenta estándar puede poner en cola 2 archivos a la vez, así que una lista de 500.000 contactos se sube en 10 archivos. Los resultados llegan por archivo, y puedes descargar cada uno en CSV, Excel o JSON.',
    'Para listas que cambian cada día, usa la API en lugar de archivos. Un trabajo por lotes admite hasta 50.000 direcciones, y una clave de API estándar puede iniciar 30 trabajos por lotes cada 15 minutos.',
    'Con grandes volúmenes, el precio por dirección baja. Un paquete de 1.000.000 de créditos cuesta 680 $. Con el plan anual, el mismo volumen mensual cuesta 408 $ al mes, que son unos 0,41 $ por cada 1.000 correos.',
    '¿Limpias más de 1 millón de correos al mes, o tienes una agencia o un negocio de datos? Nuestros planes de [verificación de correo empresarial](/enterprise) añaden precios personalizados por volumen, límites de API más altos, más archivos a la vez y un grupo de IP de verificación dedicado.',
  ],

  chooseTitle: 'Cómo elegir el mejor servicio de limpieza de listas de correo',
  chooseIntro:
    'Todos los servicios de limpieza de listas de correo dicen tener una precisión alta. Estas siete comprobaciones muestran las diferencias reales. Prueba dos o tres servicios con la misma muestra de tu propia lista antes de comprar.',
  chooseCols: ['Qué comprobar', 'Por qué importa', 'Giggal.ai'],
  chooseRows: [
    ['Resultados catch-all', 'En las listas B2B, muchas direcciones están en dominios catch-all. Un servicio que las marca como arriesgadas te obliga a adivinar.', 'Válido o no válido en cada dirección catch-all'],
    ['Resultados con gateways de seguridad de correo', 'Proofpoint, Mimecast y gateways similares ocultan el buzón. Muchos servicios devuelven desconocido para estas direcciones.', 'Válido o no válido, con 15 gateways detectados'],
    ['Precio por dirección con tu volumen', 'Compara el costo con el tamaño real de tu lista, no con el del paquete más pequeño.', 'Desde 0,0017 $ hasta 0,0007 $ por crédito'],
    ['Costo extra por direcciones difíciles', 'Algunos servicios cobran más créditos por las comprobaciones catch-all.', '1 crédito por cada dirección'],
    ['Caducidad de los créditos', 'Si los créditos caducan, tienes que volver a comprar para la siguiente lista.', 'Los créditos no caducan'],
    ['Tamaño y formato de archivo', 'Las listas grandes necesitan archivos grandes o una API.', 'CSV o Excel, hasta 50.000 por archivo, además de una API'],
    ['Prueba gratis', 'Deberías probar con tus propios datos antes de pagar.', '1.000 créditos gratis, sin tarjeta'],
  ],

  removesRows: [
    {
      result: 'No válido',
      meaning: 'El buzón o el dominio no existe. Enviar a esa dirección causa un rebote duro.',
      action: 'Eliminar',
    },
    {
      result: 'Desechable',
      meaning: 'Un buzón temporal de un servicio como Mailinator o 10MinuteMail. Pronto dejará de existir.',
      action: 'Eliminar',
    },
    {
      result: 'De rol',
      meaning: 'Un buzón compartido como info@, ventas@ o soporte@. Rara vez es una persona que toma decisiones.',
      action: 'Eliminar para prospección, conservar para listas de soporte',
    },
    {
      result: 'Duplicado',
      meaning: 'La misma dirección aparece más de una vez.',
      action: 'Conservar una copia',
    },
    {
      result: 'Catch-all, resuelto',
      meaning: 'El dominio acepta cualquier dirección. Giggal comprueba el buzón que hay detrás.',
      action: 'Conservar si es válido, eliminar si no es válido',
    },
    {
      result: 'Correo gratuito',
      meaning: 'Una dirección personal de Gmail, Outlook o Yahoo, no una dirección de trabajo.',
      action: 'Conservar en listas B2C, revisar para prospección B2B',
    },
  ],

  faqs: [
    {
      q: '¿Qué hace un servicio de limpieza de listas de correo?',
      a: 'Comprueba cada dirección de tu lista y elimina las que rebotarían o dañarían tu entregabilidad: direcciones no válidas, desechables, duplicadas y de rol. Giggal también resuelve las direcciones catch-all como válidas o no válidas en lugar de marcarlas como arriesgadas.',
    },
    {
      q: '¿Cuánto cuesta limpiar una lista de correo?',
      a: 'Un crédito por dirección, con la comprobación catch-all incluida. 10.000 direcciones cuestan 9,90 $ y tus primeros 1.000 créditos son gratis. Los créditos no caducan.',
    },
    {
      q: '¿Puedo limpiar mi lista de correo gratis?',
      a: 'Sí, hasta 1.000 direcciones. Cada cuenta nueva recibe 1.000 créditos gratis, sin tarjeta, y no caducan. Después, 10.000 direcciones cuestan 9,90 $.',
    },
    {
      q: '¿Cuánto tarda la limpieza de una lista de correo?',
      a: 'La mayoría de las listas se procesan en minutos.',
    },
    {
      q: '¿Mis contactos recibirán un correo?',
      a: 'No. Las comprobaciones hablan con el servidor de correo de destino y se detienen antes de enviar ningún mensaje. Tus contactos no ven nada.',
    },
    {
      q: '¿Qué pasa con las direcciones catch-all?',
      a: 'Cada una se comprueba y se devuelve como válida o no válida, por el mismo crédito. Conservas los contactos reales y descartas los muertos.',
    },
    {
      q: '¿Qué archivos puedo subir?',
      a: 'CSV o Excel, hasta 50.000 direcciones por archivo. Descargas la lista limpia en CSV.',
    },
    {
      q: '¿La depuración de listas es lo mismo que la limpieza de listas de correo?',
      a: 'Sí. Depuración de listas (email scrubbing), limpieza de listas e higiene de correo describen el mismo trabajo: eliminar las direcciones que no recibirán tu correo.',
    },
    {
      q: '¿Se puede limpiar una lista de 1 millón de correos?',
      a: 'Sí. Súbela en archivos de hasta 50.000 direcciones, o envíala mediante la API en trabajos por lotes del mismo tamaño. Para más de 1 millón de correos al mes, consulta nuestros planes para empresas, con precios por volumen y límites más altos.',
    },
    {
      q: '¿Cuál es el mejor servicio de limpieza de listas de correo?',
      a: 'El mejor es el que da resultados claros con tu propia lista a un precio que se ajusta a tu volumen. Comprueba cómo trata las direcciones catch-all y las que están detrás de gateways, si los créditos caducan y el costo con el tamaño de tu lista. Después prueba dos o tres servicios con la misma muestra.',
    },
  ],
}

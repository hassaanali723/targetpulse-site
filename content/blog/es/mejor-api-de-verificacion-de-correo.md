---
title: "Mejor API de verificación de correo en 2026: 11 APIs comparadas por precio, límites y catch-all"
seoTitle: "Mejor API de verificación de correo: 11 APIs (2026)"
description: "Compara 11 APIs de verificación de correo: precio por 1.000 verificaciones, límites, lotes, catch-all y cobro de desconocidos, según su documentación."
slug: mejor-api-de-verificacion-de-correo
date: 2026-12-10
updated: 2026-12-10
keyword: mejor api de verificación de correo
image: /blog/covers/es/mejor-api-de-verificacion-de-correo.webp
imageAlt: "Portada de la comparativa de la mejor API de verificación de correo: 11 APIs, de 0,45 $ a 3,20 $ por 1.000 verificaciones con 1 millón, datos revisados en diciembre de 2026"
cta: "Prueba la API de verificación de correo de Giggal.ai con 1.000 créditos gratis"
---

La mejor API de verificación de correo depende de lo que envíes a través de ella. Un formulario de registro necesita verificaciones individuales rápidas. Un equipo de cold email necesita respuestas sobre las direcciones catch-all. Un proveedor de datos necesita límites de solicitudes altos y un precio bajo con millones de verificaciones. Ninguna API gana en los tres casos.

Esta guía compara 11 APIs de verificación de correo con los datos que un desarrollador o un comprador puede comprobar: el precio con 10.000, 100.000 y 1 millón de verificaciones, los límites de solicitudes, el tamaño de lote, cómo llegan los resultados masivos, los SDK, el manejo de catch-all y si los resultados desconocidos cuestan un crédito. Cada dato sale de la documentación de la API y de la página de precios de cada proveedor, consultadas el 9 y el 10 de diciembre de 2026.

Antes de leer, debes saber dos cosas. Primero, Giggal.ai desarrolla una de estas APIs, así que también la incluimos. Contamos sus puntos débiles con la misma claridad que sus puntos fuertes. Segundo, no hicimos una prueba de precisión, y no repetimos las cifras de precisión de los proveedores. Cada proveedor mide la precisión a su manera, así que esas cifras no se pueden comparar. La última sección explica cómo probar la precisión tú mismo con tus propios datos.

## La mejor API de verificación de correo para cada necesidad

Estas elecciones salen directamente de las tablas de abajo. Cada una indica el dato en el que se basa.

- **Precio más bajo con 10.000 y 100.000 verificaciones:** Giggal.ai, con 9,90 $ y 76 $. Le sigue Reoon, con 11,90 $ y 116,40 $.
- **Precio más bajo con 1 millón de verificaciones:** MillionVerifier, con 449 $. DeBounce cuesta 750 $ y Giggal.ai cuesta 680 $.
- **Límite de solicitudes publicado más alto:** ZeroBounce, con 80.000 solicitudes cada 10 segundos en su endpoint validate.
- **Más SDK oficiales:** ZeroBounce, con bibliotecas para 13 lenguajes y plataformas.
- **Lote más grande en una sola solicitud:** Kickbox, con hasta 1 millón de direcciones por solicitud de lote.
- **Valid o invalid en direcciones catch-all:** Giggal.ai y BounceBan. BounceBan cobra 1 crédito. Giggal.ai cobra 1 crédito en las verificaciones individuales, y 1 crédito más por cada dirección catch-all en los trabajos por lotes. La mayoría de las demás APIs devuelven en su lugar un estado catch-all o risky.
- **Resultados masivos enviados a tu servidor por callback:** ZeroBounce, NeverBounce, Kickbox, Emailable, Bouncer y BounceBan. Con las demás tienes que consultar los resultados por polling.

## Qué hace una API de verificación de correo

Una API de verificación de correo comprueba si una dirección de correo puede recibir mensajes. Tu código envía una dirección y la API devuelve un estado como valid, invalid o unknown, además de indicadores que describen la dirección.

La verificación se hace por pasos. Primero, la API comprueba la sintaxis. Después busca los registros MX del dominio para encontrar su servidor de correo. Después se conecta a ese servidor y pregunta si el buzón existe. Cierra la conexión antes de enviar ningún correo, así que la persona nunca recibe nada.

La mayoría de las APIs ofrecen dos formas de llamarlas:

- **Verificaciones individuales (en tiempo real).** Envías una dirección y recibes el resultado en la misma respuesta. Sirve para formularios de registro, formularios de captación de leads e importaciones al CRM de pocos registros.
- **Trabajos masivos o por lotes.** Envías una lista en una sola solicitud. La API la procesa en segundo plano y tú recoges los resultados más tarde. Sirve para la limpieza de listas y las importaciones grandes.

## API de verificación de correo vs API de validación de correo

Mucha gente usa los dos nombres para lo mismo. Los proveedores también los mezclan. ZeroBounce llama a su producto "email validation API", mientras que Kickbox llama al mismo tipo de producto "verification API".

Cuando se marca una diferencia, es esta. Validación suele significar comprobaciones que no necesitan un servidor de correo, como las de sintaxis, dominio y dominios desechables. Son rápidas, así que sirven para formularios. Verificación significa la comprobación completa, incluida la conexión con el servidor de correo para confirmar que el buzón existe. Todas las APIs de esta guía hacen la comprobación completa. Si lo que más necesitas es comprobar direcciones mientras los usuarios las escriben, consulta nuestra [API de validación de correo](/email-validation-api) para comprobaciones en formularios.

## Cómo elegir una API de verificación de correo: 9 cosas que comparar

### 1. Los estados de resultado

Todas las APIs devuelven un estado principal. Los nombres cambian. Kickbox, Emailable, Bouncer y BounceBan usan deliverable, undeliverable, risky y unknown. ZeroBounce usa valid, invalid, catch-all, unknown, spamtrap, abuse y do_not_mail. NeverBounce usa valid, invalid, disposable, catchall y unknown.

Lee la documentación de cada estado antes de escribir código. Tu código necesita una regla para cada uno: enviar, eliminar o volver a comprobar más tarde.

### 2. Cómo maneja las direcciones catch-all

Un dominio catch-all acepta correo para cualquier dirección, sea real o no. Por eso una verificación normal no puede distinguir un buzón real de un error de escritura. La mayoría de las APIs devuelven para estas direcciones un estado como catch-all, accept-all o risky, y te dejan la decisión a ti.

Esto importa sobre todo en las listas B2B. Muchos dominios de empresa funcionan como catch-all, así que una gran parte de una lista de ventas puede volver sin una respuesta clara. Algunas APIs van más allá: comprueban si el buzón existe y luego devuelven valid o invalid. Revisa dos cosas en la documentación: ¿la API devuelve una respuesta definitiva para las direcciones catch-all, y eso cuesta más? Nuestra guía sobre [qué es una dirección de correo catch-all](/blog/what-is-a-catch-all-email-address) explica cómo funciona.

### 3. Si los resultados desconocidos cuestan un crédito

Un resultado desconocido significa que el servidor de correo no dio una respuesta clara. La mayoría de las APIs de esta guía no lo cobran, o reembolsan el crédito. Unas pocas no lo indican. Si tu lista tiene muchos resultados desconocidos, esto cambia tu costo real por respuesta útil.

### 4. El precio con tu volumen

Los precios por 1.000 verificaciones bajan a medida que compras más, y bajan a un ritmo distinto en cada proveedor. La diferencia es grande. Con 1 millón de verificaciones, las APIs de esta guía van de 449 $ a 3199 $. Compara el precio con el volumen que de verdad vas a usar, no el precio de entrada.

### 5. Límites de solicitudes

Los límites de solicitudes (rate limits) fijan cuántas solicitudes puedes enviar en un periodo de tiempo. Un formulario de registro solo necesita unas pocas solicitudes por segundo. Una plataforma que verifica millones de registros al día necesita muchas más. Revisa por separado el límite de las verificaciones individuales y el de los trabajos por lotes, porque muchas APIs los fijan por separado. Pregunta si el proveedor sube los límites a las cuentas de alto volumen.

### 6. Tamaño de lote y cómo llegan los resultados

Los tamaños de lote publicados en esta guía van de 50.000 direcciones por solicitud a 1 millón, y la API de archivos de ZeroBounce no indica ningún límite. Los resultados llegan de una de estas dos formas. Con un callback (también llamado webhook), la API envía los resultados a una URL de tu servidor cuando termina el trabajo. Con polling, tu código pregunta a la API por el estado del trabajo cada pocos segundos hasta que termina. Los callbacks necesitan menos código. El polling no necesita una URL pública de tu lado.

### 7. SDK y autenticación

Un SDK oficial te ahorra escribir código HTTP. ZeroBounce ofrece 13. Varias APIs no ofrecen ninguno, y las llamas como endpoints REST normales. No es difícil, pero revisa cómo se envía la clave de API. Algunas APIs la reciben en la query string de la URL. Las claves en las URL pueden acabar en los logs del servidor, así que una cabecera es más segura.

### 8. Créditos gratis y un modo de prueba

La mayoría de los proveedores dan de 100 a 1.000 créditos gratis. Algunos también ofrecen un sandbox o una clave de prueba que no gasta créditos. Una clave de prueba te permite crear y probar tu integración sin pagar cada ejecución.

### 9. Si los créditos caducan

La mayoría de los proveedores de esta guía dicen que sus créditos de pago por uso no caducan nunca. Los créditos de NeverBounce caducan 12 meses después de la compra. Esto importa si compras un paquete grande para conseguir un precio más bajo por 1.000.

## Comparativa de precios de las APIs de verificación de correo

Precios normales de pago por uso de la página de precios de cada proveedor, consultada el 9 y el 10 de diciembre de 2026. Son paquetes de créditos de pago único, no planes mensuales. No se incluyen precios de ofertas temporales.

| API | 10.000 verificaciones | 100.000 verificaciones | 1.000.000 verificaciones | Por 1.000 con 1M | Compra mínima |
|---|---|---|---|---|---|
| Giggal.ai | 9,90 $ | 76 $ | 680 $ | 0,68 $ | 3.000 créditos por 5 $ |
| MillionVerifier | 39 $ | 149 $ | 449 $ | 0,45 $ | 10.000 créditos por 39 $ |
| DeBounce | 25 $ | 135 $ | 750 $ | 0,75 $ | 5.000 créditos por 15 $ |
| Reoon | 11,90 $ | 116,40 $ | 972 $ | 0,97 $ | 10.000 créditos por 11,90 $ |
| Clearout | 65 $ | 400 $ | 1400 $ | 1,40 $ | 5.000 créditos por 40 $ |
| BounceBan | unos 40 $ | unos 300 $ | unos 1700 $ | unos 1,70 $ | 10.000 créditos |
| Bouncer | 60 $ | 400 $ | 2000 $ | 2,00 $ | 1.000 créditos por 8 $ |
| Emailable | 60 $ | 420 $ | 2100 $ | 2,10 $ | 5.000 créditos |
| NeverBounce | 50 $ | 400 $ | 2500 $ | 2,50 $ | 1.000 créditos por 8 $ |
| Kickbox | 70 $ | 500 $ | 2999 $ | 3,00 $ | 500 créditos por 5 $ |
| ZeroBounce | 129 $ | 649 $ | 3199 $ | 3,20 $ | 2.000 créditos por 39 $ |

BounceBan publica un precio por crédito para cada volumen en un control deslizante, así que sus totales de arriba son un cálculo nuestro a partir de esas tarifas. Clearout muestra sus precios con la palabra "onwards" ("desde"). Cuando la documentación lo indica, una verificación estándar por API cuesta 1 crédito, lo mismo que en la aplicación web del proveedor.

## Comparativa del manejo de catch-all y del cobro de resultados desconocidos

Esta tabla muestra qué devuelve cada API para una dirección catch-all y si pagas por los resultados desconocidos, según lo indican la documentación y la página de precios de cada proveedor.

| API | Qué devuelve la API para una dirección catch-all | Resultados desconocidos |
|---|---|---|
| Giggal.ai | Valid o invalid, con una puntuación catch-all de 0 a 100. Incluido en el 1 crédito de las verificaciones individuales. Los trabajos por lotes comprueban las direcciones catch-all en un segundo trabajo, a 1 crédito cada una. | Reembolsados |
| BounceBan | Verifica por defecto las direcciones catch-all y las protegidas por gateway, a 1 crédito. Puedes desactivarlo, y entonces esas direcciones devuelven unknown a 0 créditos. | Reembolsados en verificaciones masivas; las verificaciones individuales cuestan 1 crédito |
| ZeroBounce | Un estado catch-all. Una opción aparte, Verify+, ejecuta una segunda fase sobre las filas catch-all de los archivos masivos; su precio no se indica en la documentación. | No se cobran |
| Clearout | Un estado catch-all. Su función Deep Verify puede devolver un sí o un no sobre si es seguro enviar ("safe to send"), a 5 créditos por un sí o un no y 1 crédito por risky. | No se cobran |
| MillionVerifier | Un resultado catch_all. Su página de inicio dice que la verificación de catch-all está incluida sin costo adicional. | Reembolsados |
| Kickbox | Risky, con un indicador accept_all | No se cobran |
| Emailable | Risky, con un campo accept_all. La comprobación accept-all está desactivada por defecto. | Reembolsados cuando termina la lista |
| Bouncer | Risky, con un campo acceptAll | No se cobran |
| NeverBounce | Un estado catchall | No indicado |
| Reoon | Un estado catch_all, que cuesta 1 crédito | Reembolsados |
| DeBounce | Una opción gsuite detecta accept-all en los dominios de Google Workspace. Su página de precios indica la validación de catch-all a 10 créditos por dirección. | No indicado |

## Comparativa de límites de solicitudes, trabajos por lotes y SDK

| API | Límite de solicitudes publicado | Tamaño de lote | Resultados masivos | SDK oficiales |
|---|---|---|---|---|
| ZeroBounce | 80.000 solicitudes por 10 segundos en validate | Sin límite indicado en la API de archivos | Callback o polling | 13, entre ellos Python, JavaScript, Java, PHP, Go, C# y Ruby |
| Kickbox | 8.000 solicitudes por minuto y 25 solicitudes en paralelo por IP | Hasta 1 millón de direcciones | Callback o polling | Node.js, PHP, Python, Ruby |
| Emailable | 25 por segundo en verify, 5 por segundo en batch | 50.000 direcciones | Callback o polling | Ruby, Node.js, Python y una CLI |
| Bouncer | 1.000 por minuto en verificaciones en tiempo real | 100.000 direcciones | Callback o polling | Java |
| BounceBan | 25 por segundo en verificaciones individuales, 3 por segundo en verificaciones masivas | Unos 500.000 recomendados; CSV de hasta 25 MB | Webhooks o polling | Ninguno |
| NeverBounce | 10 trabajos a la vez y 50 ejecuciones al día; límite por segundo no indicado | 25 MB por solicitud | Callback o polling | PHP, Ruby, Node.js, Python, Go, .NET, Java |
| Clearout | De 45 a 190 solicitudes por minuto, según el tamaño del paquete | No indicado | Polling | Node.js |
| DeBounce | 5 llamadas a la vez | 200.000 direcciones, un trabajo masivo a la vez | Polling | Ninguno indicado |
| Reoon | 5 hilos a la vez en verificaciones individuales | 50.000 direcciones, una tarea a la vez | Polling | Ninguno |
| MillionVerifier | No indicado | No indicado | Polling | Ninguno |
| Giggal.ai | 300 solicitudes por 15 minutos; 30 trabajos por lotes por 15 minutos; se amplía por cuenta a petición | 50.000 direcciones | Polling | Ninguno; un servidor MCP, Zapier y n8n |

## Las 11 APIs de verificación de correo, una por una

### Giggal.ai

Giggal.ai es nuestro propio producto. Su [API de verificación de correo](/email-verification-api) tiene un endpoint para verificaciones individuales y un endpoint de lotes para hasta 50.000 direcciones por trabajo. En las direcciones catch-all y en las protegidas por gateway, comprueba si el buzón existe y devuelve valid o invalid con una puntuación, en lugar de un estado risky. Los resultados desconocidos se reembolsan y los créditos no caducan nunca. Las cuentas nuevas reciben 1.000 créditos gratis sin tarjeta.

Sus puntos débiles son los límites de solicitudes y las herramientas. El límite estándar de 300 solicitudes cada 15 minutos es el más bajo de esta guía. Se amplía por cuenta para los usuarios de alto volumen, pero tienes que pedirlo. No hay SDK oficial ni callback para los lotes, así que tu código consulta los resultados por polling. Los resultados de los lotes se guardan durante 48 horas.

**Buena opción para:** listas B2B de ventas y de cold email con muchas direcciones catch-all, y compradores que quieren un precio bajo de 10.000 a 1 millón de verificaciones.

### ZeroBounce

ZeroBounce tiene el límite de solicitudes publicado más alto y la mayor cantidad de SDK de esta guía. Su endpoint individual acepta un timeout de 3 a 60 segundos. Su API de archivos no indica ningún límite de tamaño de lista y puede enviar los resultados a una URL de callback. Devuelve catch-all como un estado propio. Una opción Verify+ comprueba las filas catch-all en una segunda fase en los archivos masivos. No cobra los resultados desconocidos. También es la API más cara de esta guía en todos los volúmenes que comparamos.

**Buena opción para:** equipos que quieren una lista larga de SDK y volúmenes de solicitudes muy altos, y que pueden pagarlos.

### NeverBounce

NeverBounce ofrece verificaciones individuales y trabajos masivos con una URL de callback, además de SDK para 7 lenguajes. Su documentación limita las cuentas a 10 trabajos a la vez y 50 ejecuciones al día. Las direcciones catch-all vuelven con un estado catchall. Sus créditos caducan 12 meses después de la compra, algo poco habitual en este grupo.

**Buena opción para:** equipos que trabajan en uno de los lenguajes de sus SDK y gastan los créditos en menos de un año.

### Kickbox

Kickbox acepta hasta 1 millón de direcciones en una sola solicitud de lote, la cifra más alta de esta guía. Su endpoint individual tiene un timeout por defecto de 6 segundos que puedes subir a 30. Devuelve las direcciones catch-all como risky con un indicador accept_all. Los resultados desconocidos no gastan créditos, y las claves de sandbox te permiten probar sin gastar ninguno.

**Buena opción para:** trabajos por lotes grandes y equipos que quieren un sandbox gratis para sus pruebas.

### Emailable

El endpoint individual de Emailable acepta un timeout de 2 a 10 segundos. Si la verificación no termina a tiempo, devuelve un código de estado que te indica que vuelvas a intentarlo, así que tu formulario no se queda bloqueado. Los trabajos por lotes admiten 50.000 direcciones, y hay lotes más grandes para las cuentas enterprise. La comprobación accept-all está desactivada por defecto porque ralentiza las respuestas. Las claves de prueba no gastan créditos, y los créditos no caducan nunca.

**Buena opción para:** formularios de registro en los que lo más importante es un tiempo de respuesta rápido y predecible.

### MillionVerifier

MillionVerifier es la API de precio más bajo de esta guía con 1 millón de verificaciones, a 449 $. Su endpoint individual acepta un timeout de 2 a 60 segundos. Las verificaciones masivas se hacen subiendo un archivo CSV, y tú consultas el informe por polling. Devuelve las direcciones catch-all como catch_all. No ofrece SDK ni publica un límite de solicitudes.

**Buena opción para:** limpieza de listas de alto volumen en la que el precio por 1.000 importa más que las herramientas.

### Bouncer

Bouncer acepta lotes de hasta 100.000 direcciones y puede enviar los resultados a una URL de callback. Recomienda lotes de 1.000 a 10.000. Devuelve las direcciones catch-all como risky con un campo acceptAll. No cobra los resultados desconocidos, y un sandbox te permite probar gratis. Ofrece un SDK para Java.

**Buena opción para:** trabajo con lotes medianos y callbacks.

### Clearout

El límite de solicitudes de Clearout sube con el tamaño del paquete que compras, de 45 solicitudes por minuto con un paquete de 10.000 a 190 con un paquete de 1 millón. Su función Deep Verify puede devolver un sí o un no sobre si es seguro enviar a las direcciones catch-all, a 5 créditos por respuesta definitiva. El límite de lista de Deep Verify es de 1.000 direcciones por defecto. Ofrece un SDK para Node.js.

**Buena opción para:** equipos que necesitan respuestas definitivas sobre un grupo más pequeño de direcciones catch-all y aceptan pagar más por cada verificación de esas direcciones.

### Reoon

Reoon tiene el segundo precio más bajo con 10.000 y 100.000 verificaciones. Tiene dos modos para verificaciones individuales. El quick mode (modo rápido) responde en menos de medio segundo. El power mode (modo completo) hace la verificación completa y puede tardar desde unos segundos hasta más de un minuto. Las tareas por lotes admiten 50.000 direcciones y se ejecutan una detrás de otra. Las direcciones catch-all vuelven como catch_all y cuestan 1 crédito. Para usar su API en producción, primero hay que pasar una revisión de la cuenta.

**Buena opción para:** presupuestos pequeños y formularios que solo necesitan la rapidez del quick mode.

### DeBounce

DeBounce acepta listas de hasta 200.000 direcciones, pero ejecuta un solo trabajo masivo a la vez por cuenta. Las verificaciones individuales permiten 5 llamadas a la vez. Su página de precios indica la validación de catch-all a 10 créditos por dirección. Su documentación no dice cómo se cobran los resultados desconocidos.

**Buena opción para:** verificaciones de bajo costo en listas que no necesitan respuestas sobre direcciones catch-all.

### BounceBan

BounceBan comprueba por defecto las direcciones catch-all y las protegidas por gateway, al precio normal de 1 crédito. Puedes desactivarlo con un parámetro, y entonces esas direcciones devuelven unknown sin costo. Su endpoint individual estándar espera 15 segundos y después pasa a un resultado asíncrono. Envía los resultados por webhook o te deja consultarlos por polling. No tiene SDK, y los créditos de prueba se dan si los pides por correo.

**Buena opción para:** listas B2B con muchas direcciones catch-all, en equipos que no necesitan SDK.

## Qué API de verificación de correo encaja con tu caso de uso

### Formularios de registro y de captación de leads

Necesitas un endpoint individual rápido con un timeout que controles tú. Un formulario nunca debería esperar 30 segundos. Kickbox (6 segundos por defecto) y Emailable (de 2 a 10 segundos, con un código de reintento) lo documentan con claridad. Revisa también los indicadores de direcciones desechables y de rol, para poder bloquear las direcciones temporales.

### Cold email y listas de ventas B2B

Necesitas respuestas sobre las direcciones catch-all, porque muchos dominios de empresa son catch-all. Una API que devuelve risky para ellas te obliga a adivinar, o a borrar a compradores reales. Compara qué devuelve cada API para las direcciones catch-all y cuánto cuesta, con la tabla de catch-all de arriba.

### Limpieza del CRM e importación de datos

Necesitas trabajos por lotes y resultados que puedas asociar de nuevo a tus registros. Un callback te ahorra el código de polling. Revisa cuánto tiempo se guardan los resultados, para que tu proceso de sincronización pueda recogerlos a tiempo. Si tu CRM es HubSpot o Salesforce, busca una integración ya hecha antes de escribir código.

### Proveedores de datos y plataformas SaaS

Necesitas límites de solicitudes altos, lotes grandes y un precio bajo con millones de verificaciones. Pide por escrito precios por volumen y un límite de solicitudes más alto antes de desarrollar. Si piensas revender los resultados o mostrarlos dentro de tu producto, revisa las condiciones del proveedor. Algunos, incluidos nosotros, no permiten la reventa sin un acuerdo. Para conocer los precios por volumen y los límites más altos de Giggal.ai, consulta la [verificación de correo empresarial](/enterprise).

## Cómo probar una API de verificación de correo antes de comprometerte

Las cifras de precisión de los proveedores no se pueden comparar, así que haz la prueba con tus propios datos.

1. **Regístrate para obtener créditos gratis** en dos o tres APIs de las tablas de arriba.
2. **Crea una lista de prueba de 100 a 200 direcciones** cuya respuesta ya conoces. Toma direcciones que rebotaron en campañas anteriores, direcciones que respondieron y un grupo de dominios de empresa que sabes que son catch-all. Usa solo datos que tengas derecho a tratar.
3. **Pasa la misma lista por cada API.** Usa el mismo tipo de llamada que usarás en producción, individual o por lotes.
4. **Cuenta los resultados.** Para cada API, cuenta cuántas direcciones que sabes que son buenas volvieron como valid, cuántos rebotes conocidos volvieron como invalid y cuántas direcciones volvieron como unknown, risky o catch-all.
5. **Mide el tiempo de las verificaciones individuales.** Anota la respuesta más lenta, no solo la media. En un formulario, las respuestas lentas se notan.
6. **Revisa los créditos usados.** Compara los créditos gastados con el número de respuestas útiles. Una API más barata por crédito que devuelve muchos resultados poco claros puede costar más por respuesta útil.

## Preguntas habituales sobre las APIs de verificación de correo

### ¿Existe una API de verificación de correo gratis?

La mayoría de las APIs de esta guía dan créditos gratis para empezar, normalmente de 100 a 1.000. Giggal.ai da 1.000 créditos gratis sin tarjeta. Kickbox, Emailable y Bouncer también ofrecen claves de prueba o un sandbox que no gastan créditos. Ningún proveedor de esta guía ofrece verificaciones gratis ilimitadas a través de la API.

### ¿Cuánto cuesta una API de verificación de correo?

Con 10.000 verificaciones, las APIs de esta guía cuestan de 9,90 $ a 129 $. Con 1 millón de verificaciones, cuestan de 449 $ a 3199 $, es decir, de 0,45 $ a 3,20 $ por 1.000. La mayoría cobran 1 crédito por dirección. Algunas cobran más por las verificaciones de catch-all, y algunas no cobran los resultados desconocidos.

### ¿Qué tan rápida es una API de verificación de correo?

Depende del servidor de correo que se comprueba, no solo de la API. La documentación de ZeroBounce dice que una verificación individual tarda de 1 a 30 segundos. El quick mode de Reoon responde en menos de medio segundo, pero se salta la comprobación completa del buzón. En los formularios, fija un timeout y decide qué hacer cuando se agote.

### ¿Puede una API de verificación de correo comprobar direcciones catch-all?

La mayoría de las APIs detectan los dominios catch-all y devuelven un estado catch-all, accept-all o risky. Menos APIs comprueban el propio buzón y devuelven valid o invalid. En esta guía, BounceBan lo hace a 1 crédito. Giggal.ai lo hace a 1 crédito en las verificaciones individuales, y a 1 crédito más por cada dirección catch-all en los trabajos por lotes. Clearout lo hace con Deep Verify, a 5 créditos por respuesta definitiva.

### ¿La verificación de correo garantiza cero rebotes?

No. Un buzón se puede eliminar después de comprobarlo, y algunos servidores aceptan el correo y lo rebotan más tarde. La verificación elimina la mayoría de las direcciones malas antes de enviar. Vuelve a verificar las listas antes de cada envío grande, porque las direcciones dejan de ser válidas con el tiempo.

### ¿Es seguro enviar direcciones de correo a una API de verificación?

Estás enviando datos personales a otra empresa, así que revisa su política de privacidad, dónde trata los datos y cuánto tiempo guarda los resultados. En el marco del RGPD, pregunta si el proveedor firma un acuerdo de tratamiento de datos. Envía solo las direcciones que necesitas comprobar, y guarda tu clave de API en tu servidor, nunca en el código del navegador.

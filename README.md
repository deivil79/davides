# Malatao · Expedición 02

[Entrar en la aventura](https://deivil79.github.io/davides/) · [Kit imprimible de dirección](https://deivil79.github.io/davides/kit.html)

Tres patrullas con un móvil por equipo y un adulto en cada una. Reservad 60–90 minutos. El relato es ficción inspirada en una leyenda familiar. Las respuestas y la guía de dirección son públicas. Evita leerlas si vas a jugar.

## Antes de salir

- En el navegador habitual, comprueba que pone Expedición 02. Espera al aviso de copia local. Prueba «Ensayar en casa sin GPS», recarga sin datos para comprobar la copia y termina el ensayo. La versión 2 empieza con una partida nueva.
- Si usas sellos QR, imprime tres veces la hoja 1 y una vez la hoja 2 del kit. Guarda un lote por adulto y entrega la carta a la guardiana. La cámara de un segundo teléfono lee texto, sin abrir enlaces. Si no reconoce el QR, basta con desplegar el papel.
- Acordad punto de reunión, hora de regreso y un tramo seguro de ida y vuelta. Usad todos el mismo tipo de recorrido. Las cifras son distancias en línea recta desde la mesa. El recorrido corto usa radios de 45, 100, 155, 85 y 25 m. El extendido usa 80, 180, 300, 140 y 25 m. Dad la vuelta en la tercera parada. Si el sendero gira o el GPS falla, validación manual sin penalización. No os desviéis del camino.
- Salid cada tres minutos. Turnad navegación, lectura, cámara y portavocía. Las fotos y grabaciones se hacen fuera de la aplicación.

## Enlaces y privacidad

La aplicación no pide nombres. El GPS y el rastro quedan en el navegador. La ortofoto es opcional, con teselas PNOA del IGN que revelan la zona consultada. La narración usa la voz del sistema y su disponibilidad depende del dispositivo. Siempre se ofrece el texto.

El marcador opcional usa PeerJS desde jsDelivr dentro de un marco aislado. Una patrulla crea una sala, las otras introducen sus ocho cifras. Requiere internet, señalización externa y redes compatibles con WebRTC. Los participantes y proveedores de conexión pueden conocer direcciones IP. La aplicación solo comparte número de patrulla, etapas y puntos. No autentica jugadores. Mantened la pestaña anfitriona abierta. Si falla el enlace, reunid los teléfonos al final y rellenad la clasificación a mano.

## Mantenimiento

Sitio estático sin compilación. Para probar en local usa localhost con un servidor HTTP. Para GPS y caché en móviles se necesita HTTPS. Al actualizar, incrementa la versión de caché en sw.js y en la comprobación de index.html. No se guardan las teselas ni el marcador en la copia offline.

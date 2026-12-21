---
draft: false
title: "Tarjeta de fidelización en Apple Wallet y Google Wallet"
snippet: "Cómo crear una tarjeta de fidelización digital en Apple Wallet y Google Wallet para tu negocio local: cómo funciona, diferencias, costes y pasos, sin crear una app."
image: {
    src: "/img/blog/wallet-fidelitzacio-negocis-locals.webp",
    alt: "Tarjeta de fidelización digital en Apple Wallet y Google Wallet para hostelería"
}
publishDate: "2026-03-27 10:00"
category: "Estrategia digital"
author: "Jaume Tur"
tags: [wallet, fidelizacion, apple-wallet, google-wallet, hosteleria, pymes]
lang: "es"
canonicalUrl: "https://jaumetur.es/blog/tarjetas-fidelizacion-wallet-negocios-locales/"
---

Las tarjetas de fidelización de cartón tienen un problema crónico: se pierden, se lavan dentro del bolsillo del pantalón o el cliente se las olvida en casa justo el día que vuelve al local. Por otra parte, obligar a un usuario a descargar una aplicación de 80 MB solo para acumular sellos de pizza o café tiene una tasa de rechazo superior al 90%.

La solución más sencilla y eficiente ya viene instalada en todos los smartphones del mercado: **Apple Wallet** y **Google Wallet**.

---

## 1. Cómo funciona el flujo de fidelización digital

A diferencia de una app nativa, un pase de Wallet (`.pkpass` en iOS o un enlace firmado en Google Wallet) se añade con un solo toque desde un enlace web o un código QR situado en el mostrador.

1. **Alta inmediata:** El usuario entra en la web del restaurante o escanea un cartel, pulsa «Añadir a Wallet» y la tarjeta queda guardada en su teléfono.
2. **Escaneo en caja:** La tarjeta contiene un código QR único por usuario. Al pagar, el camarero escanea el código con un móvil o una tableta del local y suma +1 sello.
3. **Actualización en tiempo real:** La tarjeta se actualiza automáticamente en la pantalla del cliente mediante una notificación *push* silenciosa (*«¡Has sumado 1 sello! Ya tienes 4/10»*).

---

## 2. Geofencing: notificaciones por proximidad al negocio

Una de las ventajas técnicas más potentes de los archivos de Wallet es la inclusión de coordenadas GPS (`locations`):

```json
"locations": [
  {
    "latitude": 38.9889,
    "longitude": -0.5218,
    "relevantText": "¡Estás cerca de la pizzería! Ven a recoger tu pedido."
  }
]
```

---

## 3. Tarjeta de fidelización en Apple Wallet: cómo funciona

Una tarjeta de fidelización en **Apple Wallet** es un pase con extensión `.pkpass`: un paquete que contiene un archivo `pass.json` (con los datos, el código QR y las ubicaciones), las imágenes de la tarjeta y una firma digital.

- **Requisitos:** una cuenta del *Apple Developer Program* (de pago anual) y un certificado de *Pass Type ID* con el que se firma cada pase. Sin firma válida, el iPhone rechaza la tarjeta.
- **Alta del cliente:** el cliente abre un enlace o escanea un QR desde el iPhone y pulsa «Añadir a Apple Wallet».
- **Actualización:** para sumar sellos o puntos, tu servidor avisa a Apple mediante notificaciones *push* y el iPhone descarga la versión nueva del pase.
- **Tipo de pase:** para fidelización se usa el estilo *store card*, que permite mostrar puntos, sellos o saldo.

---

## 4. Tarjeta de fidelización en Google Wallet: cómo funciona

En **Google Wallet** no se genera un archivo, sino objetos que se crean con la API de Google Wallet:

- **Clase y objeto:** primero se define una *clase de fidelización* (el diseño común: logo, colores, nombre del negocio) y después un *objeto* por cada cliente, con su saldo de puntos y su código.
- **Requisitos:** una cuenta de emisor en la consola de Google Pay y Wallet. El acceso a la API es gratuito, pero hay que solicitar la activación como emisor.
- **Alta del cliente:** un botón «Añadir a Google Wallet» enlaza a un token firmado; con un toque, la tarjeta queda guardada en el móvil Android.
- **Actualización:** tu servidor modifica el objeto mediante la API y la tarjeta se actualiza en el móvil.

---

## 5. Apple Wallet vs Google Wallet: comparativa para un negocio local

| | Apple Wallet | Google Wallet |
| :--- | :--- | :--- |
| Formato | Archivo `.pkpass` firmado | Clase y objeto creados por API |
| Cuenta necesaria | Apple Developer Program (de pago anual) | Cuenta de emisor en Google (acceso a la API gratuito) |
| Dispositivos | iPhone y Apple Watch | Móviles Android |
| Actualización | Notificaciones push de Apple | Llamadas a la API de Google |
| Notificación por cercanía | Sí, con coordenadas en el pase | Sí, con ubicaciones en el objeto |

Para llegar a todos los clientes hay que ofrecer **ambos formatos** con el mismo diseño. Un único código QR en el mostrador puede llevar a una página que detecte el móvil y ofrezca el botón correspondiente.

---

## 6. ¿Cuánto cuesta una tarjeta de fidelización digital?

El coste se reparte en tres partes:

1. **Cuentas de plataforma:** la de Apple tiene cuota anual; la de Google no cobra por el acceso a la API.
2. **Desarrollo e integración:** diseño de la tarjeta, generación de los pases, página de alta y sistema para sumar sellos en caja. Es un pago único, ajustado a lo que necesite cada negocio.
3. **Mantenimiento:** renovar el certificado de Apple, actualizar el diseño y atender incidencias.

Alternativamente existen plataformas de fidelización por suscripción mensual que lo dan resuelto, a cambio de una cuota recurrente y de depender de un tercero. Para un solo local, con pocas visitas de cada cliente, a veces compensa más una solución propia sencilla.

---

## 7. Cómo implantar una tarjeta de fidelización en tu negocio, paso a paso

1. **Define la recompensa:** por ejemplo, «a la décima visita, el café es gratis» o «cada 10 € suman 1 punto».
2. **Diseña la tarjeta:** logo, colores y un mensaje claro del progreso.
3. **Crea los pases** en Apple Wallet y Google Wallet con el mismo diseño.
4. **Coloca el QR de alta** en el mostrador, la carta y las redes sociales.
5. **Registra cada visita** escaneando el código del cliente en caja.
6. **Cumple el RGPD:** pide consentimiento para los datos que guardes y explica para qué los usas. Si activas avisos por cercanía, el cliente debe poder desactivarlos.

---

## Preguntas frecuentes

**¿Necesito una app propia?** No. Apple Wallet y Google Wallet vienen instaladas en el móvil; el cliente solo añade la tarjeta.

**¿Funciona en iPhone y en Android?** Sí: Apple Wallet cubre los iPhone y Google Wallet los Android, pero se prepara un formato para cada uno (`.pkpass` para Apple y objeto de Google Wallet para Android).

**¿Qué diferencia hay con una tarjeta de cartón?** No se pierde, se actualiza sola y permite avisar al cliente cuando pasa cerca del local.

**¿Hay un ejemplo real?** En el proyecto [Ristorante Borgia: carta digital y Pizza Pass](/projectes/pizzeria-xativa/) hay un prototipo de fidelización con sellos. Es una demo visual: no emite pases reales ni se conecta a las plataformas de Apple o Google.

¿Tienes un negocio local y quieres una tarjeta de fidelización así? Mira el [pack de digitalización local](/pricing/digitalitzacio-local/) o [cuéntame tu caso](/contact/).

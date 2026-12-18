---
title: "Acceder a Hermes desde el iPhone cuando no estás en casa (con Tailscale)"
description: "Cómo exponer tu backend local de Hermes (puerto 9119) para que la app oficial de Hermes en iOS se conecte desde cualquier red —datos móviles o Wi-Fi ajeno— sin abrir puertos públicos en el router, usando la red privada cifrada de Tailscale."
date: 2026-11-16
tags: [hermes, tailscale, ios, tutorial, redes]
keywords: ["hermes ios remoto", "tailscale hermes", "acceso remoto hermes", "hermes serve 0.0.0.0", "hermes dashboard session token"]
categories: [Hermes, Tutoriales, Redes]
featured_image: /posts/images/hermes-tailscale-portada.webp
alt: "Un iPhone en una cafetería conectado mediante un túnel cifrado de Tailscale con un Mac en casa"
---

# Acceder a Hermes desde el iPhone cuando no estás en casa (con Tailscale)

Imagina esta escena: estás en una cafetería con datos móviles, te viene una idea y quieres probar algo rápido en Hermes desde tu iPhone. Abres la app, pero… no conecta. Hermes está corriendo en tu Mac en casa, escuchando solo en `192.168.x.x:9119`, y eso solo funciona cuando estás en la misma red Wi-Fi.

Esta guía es exactamente para eso: hacer que tu iPhone pueda hablar con tu Mac desde cualquier sitio, sin tener que abrir puertos en el router ni exponer Hermes a internet abierto. Usamos Tailscale, que crea una red privada cifrada entre tus dispositivos.

![Túnel privado de Tailscale entre tu Mac en casa y tu iPhone, sin abrir puertos en el router](/posts/images/hermes-tailscale-red-privada.webp)

---

## Lo que necesitas antes de empezar

- **Hermes instalado y funcionando** en tu Mac, ya conectado con tu iPhone en Wi-Fi local (algo como `http://192.168.x.x:9119`).
- Tu token de autenticación configurado en `~/.hermes/.env` como `HERMES_DASHBOARD_SESSION_TOKEN`.
- Una cuenta de [Tailscale](https://tailscale.com) (el plan gratuito da más que de sobra para esto).

---

## Paso 1: Instala Tailscale en tu Mac

Si aún no lo tienes, instálalo con Homebrew:

```bash
brew install --cask tailscale
```

**Un detalle importante:** después de instalar, reinicia el Mac. Sé que es un rollo, pero Tailscale necesita que el sistema lo integre bien para que todo funcione sin problemas después.

---

## Paso 2: Conecta tu Mac a Tailscale

Abre la Terminal y ejecuta:

```bash
sudo tailscale up
```

Se te abrirá el navegador para iniciar sesión con tu cuenta de Tailscale. Espera a que el estado cambie a **Connected** antes de seguir.

---

## Paso 3: Consigue la IP de Tailscale de tu Mac

Esta es la IP que usará tu iPhone para encontrarte. En la Terminal:

```bash
tailscale ip
```

Copia ese resultado (algo como `100.x.y.z`). La necesitarás en el siguiente paso, así que guárdala en alguna parte.

---

## Paso 4: Detén el backend de Hermes que gestiona la app de escritorio

La app de escritorio de Hermes lanza su propio `hermes serve`, escuchando solo en la IP local de tu red Wi-Fi (por ejemplo `192.168.1.65:9119`). Para que Tailscale pueda enrutar el tráfico, necesitamos levantar Hermes nosotros mismos escuchando en todas las interfaces.

```bash
hermes serve --stop
```

---

## Paso 5: Levanta Hermes escuchando en Tailscale

Ahora inicia Hermes manualmente, abriendo el puerto 9119 en todas las interfaces de red:

```bash
hermes serve --host 0.0.0.0 --port 9119
```

**Mantén esta ventana de Terminal abierta.** Si la cierras, Hermes se detiene y el iPhone se queda sin conexión.

Para verificar que está escuchando en todas las interfaces (y no solo en localhost):

```bash
lsof -i :9119
```

Deberías ver algo como `0.0.0.0:9119` o `*:9119`. Eso significa que cualquier dispositivo en tu red Tailscale puede alcanzarlo.

---

## Paso 6: Instala Tailscale en tu iPhone

![iPhone usando Hermes desde fuera de casa, conectado a la red privada de Tailscale](/posts/images/hermes-tailscale-iphone.webp)

1. Descarga Tailscale desde la App Store.
2. Inicia sesión con la **misma cuenta** que usaste en el Mac.
3. Activa la conexión para unirte a tu tailnet.

Una vez conectado, tu iPhone forma parte de la misma red privada que tu Mac.

---

## Paso 7: Cambia la URL remota en la app de Hermes para iOS

Abre la app oficial de Hermes en tu iPhone. Ve a los ajustes de la puerta de enlace / conexión remota —donde antes tenías algo como `http://192.168.x.x:9119`— y cambia la **Remote URL** a:

```
http://<IP_DE_TAILSCALE_DE_TU_MAC>:9119
```

Sustituye `<IP_DE_TAILSCALE_DE_TU_MAC>` por la IP que copiaste en el Paso 3 (por ejemplo: `http://100.x.y.z:9119`).

Tu método de autenticación actual (`HERMES_DASHBOARD_SESSION_TOKEN`) sigue funcionando igual; no cambia nada.

---

## Paso 8: Prueba desde fuera de casa

En el iPhone, desactiva el Wi-Fi y usa datos móviles. Abre la app de Hermes, envía un mensaje y confirma que recibes respuesta. Si todo funciona, tu iPhone se está conectando a tu Mac a través del túnel cifrado de Tailscale, aunque estés a kilómetros de casa.

---

## Cosas a tener en cuenta

| Aspecto | Qué debes saber |
|---------|-----------------|
| Terminal abierta | El proceso `hermes serve --host 0.0.0.0 --port 9119` tiene que seguir corriendo en tu Mac. Si apagas la Mac o cierras la Terminal, se corta la conexión. |
| Autenticación | Tu `HERMES_DASHBOARD_SESSION_TOKEN` existente sigue funcionando. No necesitas crear usuario ni contraseña nuevos. |
| Sin puertos públicos | Tailscale crea una red privada cifrada. No expongas Hermes a internet abierto directamente. |
| Reinicio del Mac | Tras reiniciar, tendrás que volver a ejecutar `hermes serve --host 0.0.0.0 --port 9119` (o configurarlo para que inicie automáticamente). |

---

¡Listo! Ya puedes usar Hermes desde tu iPhone en cualquier lugar con datos móviles, de forma segura y sin dejar tu servidor expuesto al público.

¿Tienes un iPad Pro M1/M2 guardado? También puedes [instalar macOS en el iPad con Virtual Mac](/macos-en-ipad-como-instalarlo-con-virtual-mac-paso-a-paso) y convertirlo en un Mac portátil.

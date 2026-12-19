---
title: "Agentes de IA en el día a día: lo que Hermes hace por mí (y lo que no)"
slug: agentes-de-ia-en-el-dia-a-dia-lo-que-hermes-hace-por-mi
description: "Uso un agente de IA a diario desde el iPhone. Esto es lo que Hermes hace por mí de verdad, lo que todavía no puede hacer y cómo empezar sin complicarte."
date: 2026-12-18
tags: [inteligencia-artificial, tecnologia, programacion]
keywords: ["agentes de IA en el día a día", "para qué sirve un agente de IA", "qué puede hacer un agente de IA"]
categories: [Inteligencia Artificial, Tecnología]
featured_image: /posts/images/agentes-ia-dia-a-dia-portada.webp
alt: "iPhone conectado de forma segura con un ordenador en casa donde trabaja un agente de IA"
---

> **Respuesta rápida:** un agente de IA no es un chatbot que responde preguntas: es un programa que ejecuta tareas por ti. Revisa, avisa, investiga, escribe y programa. Yo uso Hermes a diario desde el iPhone, conectado al equipo que tengo en casa. Esto es lo que hace por mí de verdad cada semana, lo que todavía no hace bien y cómo puedes empezar sin complicarte.

Todo el mundo habla de agentes de IA, pero casi nadie cuenta qué hacen en un martes cualquiera. Las demos impresionan; el día a día es otra cosa. Por eso este artículo no va de promesas: va de mi uso real, con sus límites incluidos.

## El problema: tenerlo en casa no sirve si no llegas a él

Mi agente vive en casa. Yo, la mayor parte del día, no. Sin una forma segura de llegar a él desde fuera, Hermes sería un juguete de escritorio.

![Hermes trabajando en el ordenador de casa, con su panel de tareas y conversaciones](/posts/images/agentes-ia-hermes-escritorio.webp)

La solución que uso es Tailscale, una red privada que conecta mi iPhone con el equipo de casa como si estuvieran en la misma habitación, sin abrir puertos a internet. Lo expliqué paso a paso en [cómo acceder a Hermes desde el iPhone cuando no estás en casa](/acceder-a-hermes-desde-el-iphone-cuando-no-estas-en-casa-con-tailscale). Con eso resuelto, el agente dejó de ser un experimento y pasó a ser una herramienta diaria.

Ahora uso Hermes más desde el teléfono que desde el escritorio, y desde cualquier parte. Esa es la diferencia entre tener un agente y usar un agente.

## Tres cosas que hace por mí cada semana

### 1. Vigilar precios y avisarme solo cuando importa

La tarea que más tiempo me ahorra no es espectacular: es vigilar cosas para que yo no tenga que hacerlo. Le pido que revise precios, webs, correo y noticias, y que solo me avise cuando algo cambie de verdad. Nada de notificaciones constantes: silencio si todo sigue igual, un mensaje claro si hay novedad. Está genial para cazar ofertas de productos o de pasajes y paquetes de viaje.

La diferencia con una alerta normal es que Hermes entiende el contexto. No me manda "la página cambió"; me dice qué cambió y si me importa.

### 2. Investigar antes de decidir: el caso de los hoteles en la playa

Antes de comprar, comparar o decidir algo técnico, le encargo la primera pasada de investigación: que lea, contraste fuentes y me devuelva un resumen con opciones y enlaces. Yo decido; él hace el trabajo pesado de leer diez páginas para que yo lea una. Un ejemplo real: buscando hoteles en la playa, le pedí que me dijera los mejores y peores puntos de cada uno según los comentarios de la gente. El resultado fue increíble: me ayudó a descartar el primer hotel que había elegido, que sobre el papel parecía perfecto y en las reseñas era otra historia.

### 3. Código y borradores para este blog

También me ayuda con código y con borradores para este blog: revisar un error, preparar la estructura de un artículo, comprobar que los enlaces internos tienen sentido. Pero eso sí: no publica nada por su cuenta. Prepara, yo reviso, yo edito y yo decido.

Ese patrón — él propone, yo elijo y desarrollo desde su propuesta — es la clave de todo lo demás que cuento aquí.

![Usando Hermes desde el móvil fuera de casa, con avisos y conversación en la app](/posts/images/agentes-ia-hermes-movil.webp)

## Lo que todavía no hace bien

Sin humo: hay cosas que todavía no le delego.

- **Necesita instrucciones precisas.** Si le pido algo vago, me devuelve algo vago. La calidad de lo que hace depende mucho de la calidad de lo que le pido.
- **El juicio final es mío.** Puede descartar un hotel por las reseñas, pero no sabe qué le importa a mi familia. Todo lo que requiere criterio personal pasa por mí.

La regla que sigo es simple: si el error cuesta dinero, reputación o un disgusto familiar, lo reviso yo antes. Si el error cuesta cinco minutos, dejo que lo intente y corrijo después.

## Cómo empezar sin complicarte

No necesitas montar nada enorme. Este es el orden que recomiendo:

1. **Elige una sola tarea repetitiva y aburrida.** Una. La que haces cada semana y te da pereza.
2. **Dale acceso solo a lo que necesita** para esa tarea. Nada de llaves de todo desde el primer día.
3. **Revisa su trabajo las primeras veces.** Cuando acierte de forma consistente, amplía permisos.
4. **Si quieres usarlo fuera de casa**, monta el acceso seguro con la [guía de Tailscale](/acceder-a-hermes-desde-el-iphone-cuando-no-estas-en-casa-con-tailscale) enlazada arriba.

Si te interesa la parte técnica de elegir arquitectura para un proyecto así, lo traté en [cómo elegir la arquitectura de IA para tu proyecto](/como-elegir-la-arquitectura-de-ia-para-tu-proyecto-guia-tecnica-de-decision-en-2026).

## Preguntas frecuentes

### ¿Para qué sirve un agente de IA en el día a día?

Para delegar tareas completas, no solo preguntas: vigilar cambios y avisar, investigar un tema y resumirlo, preparar borradores, revisar código o gestionar archivos. La clave es que ejecuta pasos, no solo responde texto.

### ¿Qué diferencia hay entre un agente y un chatbot?

Un chatbot responde en una conversación. Un agente, además, actúa: usa herramientas, accede a sistemas que le permites, trabaja en segundo plano y te avisa cuando termina o cuando algo cambia.

### ¿Necesito saber programar para usar uno?

Ayuda, pero no es imprescindible para empezar con tareas sencillas. Sí necesitas criterio para revisar su trabajo y paciencia para explicarle bien qué quieres.

### ¿Es seguro darle acceso a mis cosas?

Depende de cómo lo montes. Acceso mínimo necesario, red privada como Tailscale en vez de puertos abiertos, y revisión humana en todo lo que tenga consecuencias. La seguridad no viene de serie: se diseña.

## Cierre

Mi conclusión después de usarlo a diario: el agente no me sustituye, me quita fricción. Las tareas pequeñas y repetitivas desaparecen de mi cabeza, y yo me quedo con las decisiones.

¿Y tú, qué tarea le delegarías primero a un agente? Cuéntamelo en los comentarios. Y si quieres montar el acceso desde el iPhone, empieza por la [guía de Hermes con Tailscale](/acceder-a-hermes-desde-el-iphone-cuando-no-estas-en-casa-con-tailscale).
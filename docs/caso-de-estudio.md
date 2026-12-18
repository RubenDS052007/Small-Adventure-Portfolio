# Caso de estudio — Small Adventure

## Contexto
Proyecto académico colaborativo cuyo objetivo es ofrecer una experiencia de aventura medieval en 2D y un portal que conecte a los jugadores con su universo y comunidad.

## Mi contribución
Represento al proyecto, escucho a las personas para identificar oportunidades de mejora, traslado sus propuestas al equipo y coordino el seguimiento de incidencias. Diseñé e implementé la beta web y colaboro con Edwin en el desarrollo del videojuego. Kleider desarrolló el registro de usuarios y Logatto el foro.

## Decisiones técnicas
- Separar estructura, estilos y comportamiento mediante HTML, CSS y JavaScript.
- Organizar la navegación por secciones y ofrecer una interfaz bilingüe ES/EN.
- Implementar búsqueda y filtros en el Códex.
- Persistir las ofertas rotativas en localStorage para que la tienda pueda demostrar su funcionamiento sin depender de un servidor.
- Diseñar la estructura del portal teniendo en cuenta la futura integración con la comunidad y la descarga del videojuego.

## Arquitectura de referencia
```mermaid
flowchart LR
    A[Visitante] --> B[Portal web beta]
    B --> C[Información y Códex]
    B --> D[Oferta diaria local]
    B -. integración pendiente .-> E[Comunidad: registro y foro]
    E -. por validar .-> F[API y base de datos]
    G[Juego 2D en desarrollo] -. descarga pendiente .-> B
```

Las líneas punteadas identifican integraciones pendientes de validación.

## Próximos pasos
- Incorporar la versión jugable del videojuego y los enlaces de navegación correspondientes.
- Validar la integración del registro y del foro con el backend.
- Comprobar los flujos del portal, la accesibilidad y los requisitos de seguridad.
- Incorporar capturas, demostraciones y resultados de pruebas a medida que avance el desarrollo.

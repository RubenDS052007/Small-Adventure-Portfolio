# Caso de estudio — Small Adventure

## Contexto
Proyecto colaborativo que busca presentar un videojuego de aventura medieval 2D y facilitar el acceso a su universo y comunidad mediante un portal web.

## Contribución de Rubén Sánchez
Soy el representante visible del proyecto y escucho a las personas para trasladar sus sugerencias al equipo. Coordino la respuesta y el seguimiento cuando hay problemas. Implementé la beta web y colaboro con Edwin en el desarrollo del juego. Kleider creó el registro y Logatto creó el foro.

## Decisiones técnicas
- Separar interfaz, estilos y comportamiento en HTML, CSS y JavaScript.
- Mantener una navegación clara por secciones y traducciones ES/EN mediante lógica del frontend.
- Implementar búsqueda y filtros en el Códex.
- Persistir las ofertas rotativas localmente para demostrar el comportamiento sin servidor.
- Separar la demostración pública de los módulos internos, retirando enlaces a documentos no publicados y evitando credenciales y datos reales.

## Arquitectura de referencia
```mermaid
flowchart LR
    A[Visitante] --> B[Portal web beta]
    B --> C[Información y Códex]
    B --> D[Oferta diaria local]
    B -. enlace pendiente .-> E[Comunidad: registro y foro]
    E -. por validar .-> F[API y base de datos]
    G[Juego 2D en desarrollo] -. descarga pendiente .-> B
```

Las líneas punteadas representan integración pendiente o no comprobada.

## Evidencias y próximos pasos
- Incluye el código de la beta depurada. La demo no realiza pagos ni administra cuentas reales.
- Recuperar y validar la versión actual del juego y el código del backend.
- Comprobar flujos del portal y del foro, accesibilidad y seguridad.
- Añadir capturas reales, video y resultados de pruebas cuando existan.
- No se han inventado porcentajes de avance, métricas ni resultados de pruebas.

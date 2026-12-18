# Small Adventure | Portafolio de Rubén Sánchez

**Desarrollo web · Comunicación con usuarios · Coordinación de proyecto · Colaboración en videojuegos**

Small Adventure es un proyecto académico colaborativo del programa Análisis y Desarrollo de Software (ADSO) del SENA. Su propuesta integra un videojuego de aventura medieval 2D con un portal web y una comunidad para jugadores. Este portafolio muestra el trabajo realizado hasta la fecha y distingue el código disponible de las funcionalidades que aún requieren validación.

## Mi papel en el proyecto

- **Representante del proyecto:** soy la cara visible del equipo y su punto de contacto.
- **Comunicación con usuarios:** escucho necesidades, sugerencias y problemas, y transmito esas ideas al equipo para convertirlas en mejoras.
- **Coordinación de incidencias:** cuando algo sale mal, asumo la coordinación de la respuesta y el seguimiento de la solución con el equipo.
- **Desarrollo frontend:** creé la beta del portal web, con HTML, CSS y JavaScript.
- **Desarrollo de videojuegos:** colaboro con Edwin en la elaboración del videojuego.

## Demostración de mi trabajo

La carpeta [demo/](demo/) contiene una copia pública depurada de la beta web. La interfaz conserva sus secciones y lógica, con pequeños ajustes para excluir recursos no autorizados y evitar enlaces a archivos privados.

| Módulo | Alcance de la beta |
| --- | --- |
| Inicio | Presentación y navegación del proyecto |
| Games | Información del videojuego; descarga pendiente |
| Códex | Búsqueda y filtros por criaturas, personajes y jefes |
| Lore | Resumen narrativo; documento completo no publicado |
| Social | Punto de entrada a la comunidad; enlace del foro pendiente |
| Store | Cinco personajes y oferta rotativa cada 24 h mediante almacenamiento local; no procesa compras |
| Idiomas | Español e inglés, con cambio de idioma en la interfaz |

**Cómo ejecutarla localmente:** clona o descarga este repositorio y ejecuta desde su raíz:

```bash
python -m http.server 8000 --directory demo
```

Abre http://localhost:8000. También puedes abrir `demo/index.html` directamente. Las fuentes Bangers y Nunito se cargan de Google Fonts si hay conexión, con alternativas del sistema.

## Trabajo colaborativo y créditos

| Integrante | Responsabilidad comunicada por Rubén |
| --- | --- |
| Rubén Sánchez | Representación, escucha de usuarios, coordinación de incidencias, beta del portal web y colaboración en el juego |
| Edwin | Desarrollo del videojuego junto a Rubén |
| Kleider | Desarrollo del registro de usuarios |
| Logatto | Desarrollo del foro |

La creación del registro y del foro se atribuye a sus respectivos autores, no a Rubén. Se han omitido apellidos completos de compañeros, contactos, documentos académicos internos y datos privados.

## Enfoque técnico y próximos pasos

- Frontend actual: HTML, CSS, JavaScript, manipulación del DOM, navegación por secciones, localStorage y diseño adaptable.
- Backend de comunidad: Node.js/Express y MySQL según la documentación histórica; integración y seguridad pendientes de cotejar con la fuente actual.
- Videojuego: aventura medieval 2D en desarrollo; versión y motor vigentes pendientes de confirmar con los archivos actuales.
- Gestión y diseño: Git/GitHub, Jira, Asana y Figma como herramientas de colaboración y seguimiento.
- Próximos pasos: incorporar demo del juego, comprobar el registro y foro, validar accesibilidad, seguridad e integración, y documentar resultados verificables.

[Ver caso de estudio técnico](docs/caso-de-estudio.md).

## English summary

Small Adventure is a collaborative academic project combining a medieval 2D adventure game and a bilingual web portal. I represent the project, listen to user feedback, communicate ideas to the team, coordinate issue resolution, authored the web portal beta, and collaborate on game development with Edwin. Kleider authored user registration and Logatto authored the forum. This public showcase includes the sanitized web beta and a case study, not production authentication, a playable game build, or private team data.

## Alcance y privacidad

Este repositorio es una muestra de portafolio, no un servicio en producción. No contiene el backend, base de datos, datos de usuarios, credenciales, documentos internos, enlaces a espacios privados ni arte del juego. No se ofrece una licencia de código abierto ni autorización de reutilización de materiales del equipo; cualquier licencia se acordará con los titulares respectivos.

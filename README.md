# Small Adventure | Rubén Sánchez

**Desarrollador frontend · Representante del proyecto · Coordinación de incidencias · Desarrollo colaborativo de videojuegos**

Small Adventure es un proyecto académico del programa Análisis y Desarrollo de Software (ADSO) del SENA. Integra un videojuego de aventura medieval en 2D con un portal web bilingüe y una comunidad de jugadores.

## Mi contribución

- **Representación y comunicación:** soy el punto de contacto del proyecto. Escucho a las personas, identifico sus necesidades y traslado sus ideas al equipo.
- **Coordinación de incidencias:** gestiono los problemas que surgen y coordino su seguimiento y solución con mis compañeros.
- **Desarrollo frontend:** diseñé e implementé la beta del portal web utilizando HTML, CSS y JavaScript.
- **Desarrollo del videojuego:** colaboro con Edwin en la construcción del juego.

## Portal web

En [demo/](demo/) se encuentra la beta del portal que desarrollé para Small Adventure.

| Módulo | Funcionalidad |
| --- | --- |
| Inicio | Presentación y navegación del proyecto |
| Games | Información del videojuego |
| Códex | Búsqueda y filtros por criaturas, personajes y jefes |
| Lore | Historia y universo del juego |
| Social | Acceso previsto a la comunidad |
| Store | Cinco personajes y oferta rotativa cada 24 horas mediante almacenamiento local |
| Idiomas | Interfaz en español e inglés |

### Ejecutar el portal

Clona o descarga este repositorio y ejecuta desde la carpeta raíz:

```bash
python -m http.server 8000 --directory demo
```

Abre http://localhost:8000. También puedes abrir `demo/index.html` directamente. Las fuentes Bangers y Nunito se cargan de Google Fonts cuando hay conexión.

## Equipo de desarrollo

| Integrante | Contribución |
| --- | --- |
| **Rubén Sánchez** | Representación, comunicación, coordinación de incidencias, desarrollo de la beta web y colaboración en el juego |
| Edwin | Desarrollo del videojuego junto a Rubén |
| Kleider | Registro de usuarios |
| Logatto | Foro de la comunidad |

## Tecnologías y metodología

- **Frontend:** HTML5, CSS3, JavaScript, DOM, localStorage y diseño adaptable.
- **Arquitectura web:** cliente-servidor; Node.js/Express y MySQL forman parte de la arquitectura documentada para la comunidad, pendiente de validar su integración.
- **Gestión y colaboración:** Git, GitHub, Jira, Asana y Figma.

## Estado del proyecto

La beta web está disponible para ejecución local. El videojuego, el registro y el foro continúan en desarrollo como parte del trabajo colaborativo. Los siguientes pasos son completar los enlaces del portal, validar la integración de la comunidad y documentar las pruebas del proyecto.

[Consultar el caso de estudio técnico](docs/caso-de-estudio.md).

## English summary

Small Adventure is a collaborative academic project that combines a medieval 2D adventure game with a bilingual web portal and player community. I represent the project, gather user feedback, communicate ideas to the team, coordinate issue resolution, and developed the web portal beta using HTML, CSS and JavaScript. I also collaborate with Edwin on game development. Kleider developed user registration and Logatto developed the forum. The web beta is available to run locally; game and community integration are ongoing.

## Licencia

La propiedad intelectual de Small Adventure corresponde a sus respectivos autores. Cualquier reutilización o licencia deberá acordarse con ellos.

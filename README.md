# Web de Rocío González Pérez

Web estática en español desarrollada con HTML, CSS y JavaScript. Puede servirse con cualquier servidor de archivos estáticos.

## Puesta en marcha

Desde la raíz del repositorio, con Python 3 instalado:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Abre [http://127.0.0.1:8000](http://127.0.0.1:8000). La web funciona sin instalación de dependencias ni paso de compilación.

## Estructura

| Archivo | Dónde hacer cambios |
| --- | --- |
| `index.html` | Cabecera, navegación, pie y punto de entrada. |
| `css/styles.css` | Temas, tipografía, diseño adaptable y animaciones. |
| `js/pages.js` | Títulos y contenido HTML de cada página y artículo. |
| `js/app.js` | Enrutado, menú móvil, temas, mapas, filtros y contacto. |
| `assets/rocio-gonzalez.webp` | Fotografía local reutilizada en las páginas. |
| `rocio-web-v6-logos-movil.html` | Entrega original conservada como referencia. Edita la versión de `index.html` para futuros cambios. |

## Desarrollo

- Las rutas se definen en `js/pages.js`. Usa enlaces como `#/blog` y `#/servicios~mentorias`. Para añadir una página, crea una entrada con `title` y `html`, y añade el enlace donde corresponda.
- El formulario de contacto prepara y copia un borrador y abre el cliente de correo mediante `mailto:`. Usa el comportamiento original, con el destinatario vacío. Para recibir consultas, configura el destinatario en `js/app.js` o integra un servicio de envío.
- Algunos logotipos se cargan desde sitios externos y disponen de alternativas visuales. La disponibilidad de esas imágenes depende de sus proveedores.
- Para desplegar, sirve `index.html` junto a las carpetas `css/`, `js/` y `assets/`, conservando las rutas relativas. El enrutado mediante hash permite enlazar secciones directamente con un alojamiento estático.

## Comprobaciones antes de un cambio

1. Abre la portada y comprueba la fotografía y el carrusel de logotipos.
2. Prueba la navegación, el menú en móvil, el cambio de tema y los filtros del blog.
3. Abre una ruta o ancla directamente y comprueba que carga el contenido esperado.
4. En contacto, comprueba que un formulario válido prepara el borrador.

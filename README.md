# Feliz cumpleaños, Corazón · 23 años

Experiencia web inmersiva, narrativa y *mobile-first* diseñada especialmente para celebrar los **23 años de Corazón** (9 de diciembre de 2026), optimizada para iOS Safari (iPhone 14 Pro) y despliegue directo en **GitHub Pages**.

## Estructura de la historia (5 Actos)

1. **Acto I · Pide un deseo:** pastel minimalista con velas "23" que se apagan soplando al micrófono del celular o manteniendo presionado el botón; al apagarse sube humo suave, estallan destellos dorados y arranca la música con *fade-in*.
2. **Acto II · 23 Años de Luz:** reloj en vivo del tiempo que lleva iluminando el mundo (desde el 9 de diciembre de 2003) + tres sellos dorados interactivos.
3. **Acto III · Cielo de Linternas:** cielo nocturno en `<canvas>` con linternas flotantes; permite descubrir 8 deseos para sus 23 años y escribir y soltar su propio deseo de cumpleaños (guardado en `localStorage`).
4. **Acto IV · Nuestro Álbum:** presentación tipo *scrapbook* / Polaroid con cinta decorativa, deslizamiento táctil (*swipe*), tira de miniaturas (*filmstrip*) y visor en pantalla completa (*Lightbox*).
5. **Acto V · Tu Regalo:** caja de regalo interactiva con listón que se desata en 3 toques para revelar la carta de cumpleaños, acceso directo a la canción especial y botón de abrazo por WhatsApp.

## Estructura del proyecto

```text
feliz-cumpleanos/
├── index.html          # Estructura de los 5 Actos y reproductor global
├── css/
│   └── styles.css      # Paleta lila/morado/dorado/crema, Montserrat local e iOS safe areas
├── js/
│   ├── config.js       # Toda la configuración editable (textos, fotos, canciones, carta)
│   └── app.js          # Motor de escenas, velas, linternas, álbum, regalo y audio
└── assets/
    ├── fonts/          # Montserrat variable (.woff2) local
    ├── audio/          # Canciones optimizadas en AAC .m4a (nativo para iPhone)
    └── img/            # Fotografías del álbum (recuerdo-01.jpeg ... recuerdo-14.jpeg)
```

## Cómo personalizar

Todo el contenido editable está centralizado en [`js/config.js`](js/config.js):

- **Agregar la canción especial de cumpleaños:**
  1. Guarda el audio optimizado (`.m4a` a 128 kbps con `faststart`) en `assets/audio/cumpleanos.m4a`.
  2. En `js/config.js`, dentro de `birthdaySpecialSong`, cambia `enabled: true` y ajusta `title` y `artist`.
- **Cambiar o agregar fotos:** guarda nuevas imágenes en `assets/img/` y regístralas en `album` dentro de `js/config.js`.
- **Editar la carta, deseos o sellos:** modifica `letter`, `wishes` o `seals` en `js/config.js`.

## Vista previa en local

```powershell
python -m http.server 8080
```

Abre `http://localhost:8080` en tu navegador.

## Despliegue en GitHub Pages

1. Crea el repositorio vacío `AlanSanchez-379/feliz-cumpleanos` en GitHub.
2. Sube la rama principal:
   ```powershell
   git push -u origin main
   ```
3. En GitHub ve a **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)`**.

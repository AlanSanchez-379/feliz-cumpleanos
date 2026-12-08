# Un universo para ti, Corazón · 23 años

Experiencia web inmersiva, narrativa y *mobile-first* creada especialmente para celebrar los **23 años de Corazón** (8 de diciembre de 2026), diseñada con paleta lavanda/lila, morado profundo, destellos dorados, luz cálida de velas y tonos crema, combinando **Montserrat** y escritura manuscrita (**Dancing Script**) cargadas en local.

## El recorrido completo (8 escenas)

1. **La invitación:** pantalla nocturna estrellada con un sobre iluminado y sello de cera `23`; al tocarlo brotan destellos dorados, arranca la música suavemente y se abre el universo.
2. **Hoy es tu día:** pastel digital de 23 años con velas que se apagan tocándolas, manteniendo presionado o soplando al micrófono del celular, seguido de cuenta regresiva / reloj en vivo de sus 23 años.
3. **Un jardín para ti:** jardín de flores luminosas interactivas (7 razones + 2 pétalos dorados con mensajes secretos).
4. **Nuestro universo:** álbum estilo *scrapbook* con filtro por 5 categorías, fecha, descripción, frase, *swipe*, tira de miniaturas, Lightbox pantalla completa y fragmentos estilo WhatsApp.
5. **Tu pequeño mundo:** rincón gatuno interactivo, patines lavanda con ruedas animadas, rincón dulce (fresas, chocolatito caliente, postre), receta ilustrada para cocinar juntos y un guiño sutil a *One Piece*.
6. **Una carta para ti:** carta cerrada con sello de cera que se despliega acompañada de una fotografía de ustedes y revela cada párrafo progresivamente, con espacio dedicado para la canción especial de cumpleaños.
7. **Tres pequeñas sorpresas:** tres regalos virtuales individuales (una razón especial, un recuerdo secreto y una promesa juntos).
8. **Un deseo para ti:** cielo nocturno interactivo con linternas flotantes, estrella fugaz al presionar «Pedir un deseo», mensaje final, linterna para su propio deseo y botón directo a WhatsApp.

## Estructura del proyecto

```text
feliz-cumpleanos/
├── index.html          # Las 8 escenas, navegación discreta y reproductor global
├── css/
│   └── styles.css      # Paleta, Montserrat + Dancing Script locales e iOS safe areas
├── js/
│   ├── config.js       # Todo el contenido personalizable en un solo archivo
│   └── app.js          # Motor de escenas, interacciones, Canvas y audio con fade
└── assets/
    ├── fonts/          # Montserrat y Dancing Script (.woff2) locales
    ├── audio/          # 7 canciones optimizadas en AAC .m4a (nativo para iPhone)
    └── img/            # 14 fotografías reales (recuerdo-01.jpeg ... recuerdo-14.jpeg)
```

## Personalización rápida (`js/config.js`)

- **Canción especial de cumpleaños:** guarda el audio optimizado en `assets/audio/cumpleanos.m4a` y cambia `enabled: true` en `birthdaySpecialSong`.
- **Fragmentos reales de WhatsApp:** edita el arreglo `chatSnippets`.
- **Carta, flores, sorpresas, gustos o fotos:** todo está agrupado en [`js/config.js`](js/config.js).

## Vista previa en local y despliegue

```powershell
python -m http.server 8080
```

Para subir a GitHub Pages (`AlanSanchez-379/feliz-cumpleanos`):
```powershell
git push -u origin main
```
Y en GitHub activa **Settings → Pages → Branch: `main` / `/ (root)`**.

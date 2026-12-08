/* =========================================================================
   CONFIGURACIÓN EDITABLE · UN UNIVERSO PARA TI, CORAZÓN (23 AÑOS)
   Modifica aquí textos, fotos, fragmentos de chat, gustos, carta o canciones.
   ========================================================================= */

window.BIRTHDAY_CONFIG = {
    recipient: 'Corazón',
    age: 23,
    birthDateISO: '2003-12-08T00:00:00',
    celebrationDateISO: '2026-12-08T00:00:00',

    // WhatsApp directo para el abrazo final (México +52)
    whatsappPhone: '524771131587',
    whatsappFinalMessage: 'Hola mi niño, acabo de recorrer todo mi universo de cumpleaños de 23 años. Te amo muchísimo.',

    // Espacio reservado para la canción especial de cumpleaños
    // Cuando la agregues en assets/audio/cumpleanos.m4a cambia enabled: true
    birthdaySpecialSong: {
        enabled: false,
        id: 'cumpleanos',
        title: 'Canción especial de tus 23',
        artist: 'Para ti, Corazón',
        src: 'assets/audio/cumpleanos.m4a',
        startAt: 0,
        volume: 0.95
    },

    // Playlist optimizada (.m4a nativo para iPhone Safari)
    playlist: [
        { id: 'bg', title: 'Nuestra melodía', artist: 'Apocalypse', src: 'assets/audio/apocalypse.m4a', startAt: 0.5, volume: 0.55 },
        { id: 'arrullo', title: 'Arrullo de Estrellas', artist: 'Zoé', src: 'assets/audio/arrullo-de-estrellas.m4a', startAt: 0, volume: 0.88 },
        { id: 'vivo', title: 'Vivo', artist: 'Gustavo Cerati', src: 'assets/audio/vivo.m4a', startAt: 0, volume: 0.88 },
        { id: 'tepara3', title: 'Té Para 3 (MTV Unplugged)', artist: 'Soda Stereo', src: 'assets/audio/te-para-3.m4a', startAt: 0, volume: 0.88 },
        { id: 'curiosidad', title: 'La Curiosidad', artist: 'Ivan Cornejo', src: 'assets/audio/la-curiosidad.m4a', startAt: 0, volume: 0.88 },
        { id: 'hastalamuerte', title: 'Hasta la Muerte', artist: 'Eslabon Armado, Ivan Cornejo', src: 'assets/audio/hasta-la-muerte.m4a', startAt: 0, volume: 0.88 },
        { id: 'pharsyde', title: 'Pharsyde', artist: 'A$AP Rocky', src: 'assets/audio/pharsyde.m4a', startAt: 0, volume: 0.88 }
    ],

    // 03 · Jardín de flores luminosas (7 razones principales + 2 pétalos secretos)
    garden: [
        { label: 'Sonrisa', title: 'Tu manera de sonreír', text: 'Me encanta tu manera de sonreír; tiene ese efecto inmediato de hacer que cualquier día pesado se sienta mucho más ligero.' },
        { label: 'Ocurrencias', title: 'Tus ocurrencias', text: 'Amo tus ocurrencias y cómo puedes hacerme reír incluso cuando menos me lo espero.' },
        { label: 'Pasión', title: 'Cuando hablas de lo que amas', text: 'Me encanta escucharte hablar de las cosas que te emocionan y ver cómo te brillan los ojos cuando cuentas algo que disfrutas.' },
        { label: 'Esencia', title: 'Tu manera de ser', text: 'Admiro tu manera de ser: tu fuerza, tu sensibilidad, tu forma de ver la vida y lo valiosa que eres.' },
        { label: 'Sencillez', title: 'Lo cotidiano contigo', text: 'Me gusta compartir contigo hasta los momentos más sencillos, porque a tu lado no hace falta un gran plan para pasarla increíble.' },
        { label: 'Planes', title: 'Cocinar y planear juntos', text: 'Me encanta cuando cocinamos o hacemos planes juntos, inventando pequeñas tradiciones que ya se sienten solo nuestras.' },
        { label: 'Detalles', title: 'Que seas tú', text: 'Amo que seas tú, incluso en esos pequeños detalles que quizá no notas pero que a mí me enamoran todos los días.' },
        { label: 'Pétalo secreto I', secret: true, title: 'Mensaje secreto de pétalo dorado', text: 'A veces me quedo mirándote en silencio solo pensando en la enorme suerte que tuve de que nuestros caminos coincidieran desde agosto de 2025.' },
        { label: 'Pétalo secreto II', secret: true, title: 'Otro secreto para tus 23', text: 'Guarda esto siempre contigo: no necesitas ser perfecta para ser la persona más especial en mi mundo.' }
    ],

    // 04 · Categorías y fotografías del Álbum Scrapbook
    albumCategories: [
        'Todas',
        'Nuestros comienzos',
        'Nuestras aventuras',
        'Mis fotos favoritas',
        'Momentos random',
        'Lo cotidiano contigo'
    ],
    album: [
        { src: 'assets/img/recuerdo-01.jpeg', category: 'Nuestros comienzos', date: 'Mayo – Junio 2026', desc: 'El principio de esta etapa juntos', quote: 'Donde la paciencia y la distancia se convirtieron en abrazos reales.' },
        { src: 'assets/img/recuerdo-02.jpeg', category: 'Lo cotidiano contigo', date: 'Junio 2026', desc: 'Coincidir en un día normal', quote: 'Contigo hasta las tardes sencillas terminan siendo mis favoritas.' },
        { src: 'assets/img/recuerdo-03.jpeg', category: 'Mis fotos favoritas', date: 'Verano 2026', desc: 'Esa sonrisa que guardo siempre', quote: 'Una de las razones por las que hoy celebro tanto tus 23 años.' },
        { src: 'assets/img/recuerdo-04.jpeg', category: 'Nuestras aventuras', date: 'Julio 2026', desc: 'Saliendo a explorar juntos', quote: 'Cada salida contigo suma un recuerdo que no cambiaría por nada.' },
        { src: 'assets/img/recuerdo-05.jpeg', category: 'Mis fotos favoritas', date: 'Agosto 2026', desc: 'Cerquita de ti', quote: 'Mi lugar seguro siempre termina estando justo a tu lado.' },
        { src: 'assets/img/recuerdo-06.jpeg', category: 'Momentos random', date: 'Agosto 2026', desc: 'Risas espontáneas sin filtro', quote: 'Amo que contigo siempre haya una ocurrencia nueva para reírnos.' },
        { src: 'assets/img/recuerdo-07.jpeg', category: 'Nuestras aventuras', date: 'Septiembre 2026', desc: 'Más experiencias, más nosotros', quote: 'Construyendo nuestra propia colección de historias y fotografías.' },
        { src: 'assets/img/recuerdo-08.jpeg', category: 'Mis fotos favoritas', date: 'Septiembre 2026', desc: 'Tu luz propia', quote: 'Me encanta cómo haces que cualquier momento se sienta más cálido.' },
        { src: 'assets/img/recuerdo-09.jpeg', category: 'Nuestras aventuras', date: 'Octubre 2026', desc: 'Planes y disfraces', quote: 'Desde imaginar viajes hasta disfrutar cada plan que armamos juntos.' },
        { src: 'assets/img/recuerdo-10.jpeg', category: 'Lo cotidiano contigo', date: 'Octubre 2026', desc: 'Tardes tranquilas', quote: 'Pláticas largas, antojos y esa calma bonita de estar contigo.' },
        { src: 'assets/img/recuerdo-11.jpeg', category: 'Momentos random', date: 'Noviembre 2026', desc: 'Complicidad de la nuestra', quote: 'Las bromas y pequeños momentos que solo tú y yo entendemos.' },
        { src: 'assets/img/recuerdo-12.jpeg', category: 'Nuestros comienzos', date: 'Noviembre 2026', desc: 'Seis meses eligiéndonos', quote: 'Siempre del mismo lado, aprendiendo y cuidándonos el corazón.' },
        { src: 'assets/img/recuerdo-13.jpeg', category: 'Lo cotidiano contigo', date: 'Noviembre 2026', desc: 'Pequeños detalles que se quedan', quote: 'Lo más sencillo contigo siempre merece una fotografía.' },
        { src: 'assets/img/recuerdo-14.jpeg', category: 'Mis fotos favoritas', date: '8 de diciembre 2026', desc: 'Celebrando tus 23 años', quote: 'Y apenas vamos por el principio de todas las fotos que nos faltan.' }
    ],

    // Fragmentos estilo WhatsApp (edita aquí con frases reales de su chat si quieres)
    chatSnippets: [
        { from: 'me', text: '¿Vamos por un chocolatito a Mati Mati o armamos plan tranquilo hoy?', time: 'Recuerdo nuestro' },
        { from: 'her', text: 'Contigo cualquier plan está bonito, hasta solo vernos un ratito.', time: 'Nuestras pláticas' },
        { from: 'me', text: 'Gracias por hacer que mis días se sientan tan bonitos, mi niña hermosa.', time: 'Siempre' }
    ],

    // 05 · Tu pequeño mundo (gustos de ella)
    cats: [
        { name: 'Michi Lila', color: '#DC95FF', msg: 'Miau oficial de cumpleaños: dice este gatito que hoy mereces doble dosis de apapachos y cero pendientes.' },
        { name: 'Michi Crema', color: '#FFF4D6', msg: 'Secreto gatuno: cada vez que sonríes, alguien por aquí se enamora otro poquito más de ti.' },
        { name: 'Michi Dorado', color: '#F5D08A', msg: 'Deseo felino para tus 23: siestas ricas, abrazos largos y muchos días tranquilos y bonitos.' }
    ],
    skateMessages: [
        'Me encanta verte disfrutar sobre tus patines, libre, feliz y con esa energía tan tuya.',
        'Promesa pendiente: más salidas a verte patinar, echar porras y luego ir por algo rico.'
    ],
    sweets: [
        { label: 'Fresas con chocolate', msg: 'Fresas cubiertas de chocolate y una tarde larga para consentirte como te mereces en tus 23.' },
        { label: 'Chocolatito Mati Mati', msg: 'Un chocolatito calientito de esos que nos recuerdan nuestros primeros planes juntos.' },
        { label: 'Postre de cumpleaños', msg: 'Hoy las calorías no cuentan: tú eliges el postre, la nieve o el cafecito que más se te antoje.' }
    ],
    recipe: [
        '1 tarde sin prisas y muchas ganas de reírnos juntos.',
        'Tu música favorita sonando bajito en la cocina.',
        'Algo rico para preparar en equipo (y probar antes de tiempo).',
        '1 toque de chocolate o postre para cerrar con broche de oro.',
        'Abrazos ilimitados mientras cocinamos.'
    ],
    onePieceNotes: [
        { title: 'Hacia nuestro propio Grand Line', body: 'Como en One Piece: el verdadero tesoro no es solo el destino, sino disfrutar cada isla y aventura con la persona correcta a bordo.' },
        { title: 'Tripulación de dos', body: 'Sin importar qué tan lejos esté la siguiente aventura —o el próximo viaje—, quiero seguir navegando contigo en tus 23.' }
    ],

    // 06 · Carta de cumpleaños (aparición progresiva)
    letter: {
        title: 'Para mi niña hermosa · 23 Años',
        paragraphs: [
            '<strong>¡Feliz cumpleaños, mi amor!</strong>',
            'Hoy celebramos 23 años desde el día en que llegaste al mundo para hacerlo más bonito. Quise regalarte este pequeño universo porque mereces un detalle que te recuerde, en cada rincón, cuánto te observo, te admiro y te quiero.',
            'Me llena de orgullo la mujer que eres: valiente, inteligente, sensible, capaz de lograr cosas enormes —como haber vivido tu aventura estudiando en Francia— y al mismo tiempo conservar esa dulzura y esas ocurrencias que iluminan mis días.',
            'Gracias por dejarme ser parte de tus 23, por tu confianza, por cada plática, por tus abrazos, por nuestras tardes sencillas y por enseñarme lo bonito que es caminar del mismo lado.',
            'Deseo que esta nueva vuelta al sol te regale salud, calma, metas cumplidas, tardes sobre ruedas, cafés ricos, canciones que te ericen la piel y motivos nuevos para sonreír todos los días.',
            '<strong>Felices 23 años, Corazón. Qué suerte la mía poder celebrarte hoy.</strong>'
        ],
        signature: 'Con todo mi amor,<br>Tu niño.'
    },

    // 07 · Tres pequeñas sorpresas (Regalo 1, 2 y 3)
    surprises: [
        {
            num: 'Regalo 01',
            title: 'Una razón especial',
            hint: 'Toca para abrir algo que admiro de ti',
            body: 'Admiro profundamente tu fortaleza y tu corazón: cómo persigues tus metas con determinación sin perder nunca la calidez ni la forma tan bonita en que quieres a quienes te rodean.'
        },
        {
            num: 'Regalo 02',
            title: 'Un mensaje secreto',
            hint: 'Toca para abrir un recuerdo que me hace sonreír',
            body: 'Me saca una sonrisa enorme recordar lo natural que se sintió volver a vernos de cerca después de tanta espera: desde nuestras vueltas espontáneas, Halloween y las partidas de Roblox, hasta esas pláticas donde se nos va la hora.'
        },
        {
            num: 'Regalo 03',
            title: 'Una promesa juntos',
            hint: 'Toca para abrir una experiencia por vivir',
            body: 'Para tus 23 te prometo seguir sumando experiencias juntos: ese viaje soñado a CDMX, más cenas cocinadas en equipo, nuevas fotos para llenar este álbum y mil momentos más para celebrar tu vida.'
        }
    ],

    // 08 · Mensaje exacto del Gran Final
    finalMessage: [
        'Mi niña hermosa, hoy comienza un nuevo capítulo de tu vida. No puedo prometerte que todos los días serán perfectos, pero sí quiero seguir estando presente en muchos de ellos.',
        'Quiero verte cumplir tus sueños, acompañarte en tus aventuras, celebrar tus logros y recordarte siempre lo maravillosa que eres.',
        'Ojalá este nuevo año te devuelva multiplicado todo lo bonito que llevas dentro.'
    ]
};

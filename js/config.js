/* =========================================================================
   CONFIGURACIÓN PERSONALIZABLE · FELIZ CUMPLEAÑOS, CORAZÓN (23 AÑOS)
   Edita aquí cualquier texto, fecha, canción, deseo o foto sin tocar app.js
   ========================================================================= */

window.BIRTHDAY_CONFIG = {
    recipient: 'Corazón',
    age: 23,
    // Nacimiento: 9 de diciembre de 2003 (cumple 23 el 9 de diciembre de 2026)
    birthDateISO: '2003-12-09T00:00:00',
    celebrationDateISO: '2026-12-09T00:00:00',

    // WhatsApp directo para el abrazo final (México +52)
    whatsappPhone: '524771131587',
    whatsappFinalMessage: 'Hola mi niño, acabo de terminar de ver mi regalo de cumpleaños de 23 años. Te amo muchísimo.',

    // =====================================================================
    // CANCIÓN ESPECIAL DE CUMPLEAÑOS (espacio reservado)
    // Cuando descargues tu canción especial, guárdala como:
    //   assets/audio/cumpleanos.m4a
    // y cambia enabled: true (con el título y artista que quieras).
    // =====================================================================
    birthdaySpecialSong: {
        enabled: false,
        id: 'cumpleanos',
        title: 'Canción especial de tus 23',
        artist: 'Para ti, Corazón',
        src: 'assets/audio/cumpleanos.m4a',
        startAt: 0,
        volume: 0.95
    },

    // Playlist principal optimizada (.m4a nativo para iPhone Safari)
    playlist: [
        { id: 'bg', title: 'Nuestra melodía', artist: 'Apocalypse', src: 'assets/audio/apocalypse.m4a', startAt: 0.5, volume: 0.55 },
        { id: 'love', title: 'Nuestra canción', artist: 'Especial para ti', src: 'assets/audio/amor.m4a', startAt: 0, volume: 0.92 },
        { id: 'arrullo', title: 'Arrullo de Estrellas', artist: 'Zoé', src: 'assets/audio/arrullo-de-estrellas.m4a', startAt: 0, volume: 0.88 },
        { id: 'vivo', title: 'Vivo', artist: 'Gustavo Cerati', src: 'assets/audio/vivo.m4a', startAt: 0, volume: 0.88 },
        { id: 'tepara3', title: 'Té Para 3 (MTV Unplugged)', artist: 'Soda Stereo', src: 'assets/audio/te-para-3.m4a', startAt: 0, volume: 0.88 },
        { id: 'curiosidad', title: 'La Curiosidad', artist: 'Ivan Cornejo', src: 'assets/audio/la-curiosidad.m4a', startAt: 0, volume: 0.88 },
        { id: 'hastalamuerte', title: 'Hasta la Muerte', artist: 'Eslabon Armado, Ivan Cornejo', src: 'assets/audio/hasta-la-muerte.m4a', startAt: 0, volume: 0.88 },
        { id: 'yebba', title: "Yebba's Heartbreak", artist: 'Drake', src: 'assets/audio/yebbas-heartbreak.m4a', startAt: 0, volume: 0.88 },
        { id: 'pharsyde', title: 'Pharsyde', artist: 'A$AP Rocky', src: 'assets/audio/pharsyde.m4a', startAt: 0, volume: 0.88 }
    ],

    // Acto II · 3 sellos dorados que celebran quién es ella
    seals: [
        {
            num: '01',
            title: 'Tu luz propia',
            body: 'Tienes una forma de iluminar los lugares a los que llegas sin siquiera intentarlo. Me encanta ver cómo brillas cuando hablas de lo que te apasiona.'
        },
        {
            num: '02',
            title: 'Tu fuerza y corazón',
            body: 'Admiro la mujer valiente, capaz y sensible que eres. Lo que ya has construido —incluso lejos de casa— y todo lo que viene para tus 23 años.'
        },
        {
            num: '03',
            title: 'La magia de coincidir',
            body: 'Qué fortuna la mía poder celebrar tu cumpleaños a tu lado, abrazarte hoy y acompañarte mientras cumples cada sueño que guardas.'
        }
    ],

    // Acto III · Deseos tuyos que suben en linternas al cielo
    wishes: [
        { tag: 'Deseo 01 · Calma', title: 'Que nunca te falte paz', text: 'Que en tus 23 años siempre encuentres calma en medio del ruido y un abrazo seguro al final del día.' },
        { tag: 'Deseo 02 · Metas', title: 'Que cumplas tus sueños', text: 'Que cada proyecto, idea y meta que traes en mente tome forma y te llene de orgullo.' },
        { tag: 'Deseo 03 · Alegría', title: 'Motivos diarios para sonreír', text: 'Que nunca falten las risas espontáneas, las pláticas largas y los días que se sienten ligeros.' },
        { tag: 'Deseo 04 · Aventura', title: 'Nuevos lugares por descubrir', text: 'Que este nuevo año te regale viajes, fotografías nuevas y recuerdos que nos hagan sonreír al mirarlos.' },
        { tag: 'Deseo 05 · Amor propio', title: 'Que siempre reconozcas lo que vales', text: 'Que jamás olvides lo increíble, inteligente y hermosa que eres, por dentro y por fuera.' },
        { tag: 'Deseo 06 · Salud', title: 'Días llenos de energía bonita', text: 'Que tengas salud, descanso, momentos para consentirte y rodearte de gente que te quiera bonito.' },
        { tag: 'Deseo 07 · Magia', title: 'Sorpresas inesperadas', text: 'Que la vida te sorprenda con noticias buenas, pequeños milagros cotidianos y motivos para celebrar.' },
        { tag: 'Deseo 08 · Nosotros', title: 'Seguir celebrándote muchos años más', text: 'Que este sea solo uno de muchos cumpleaños en los que pueda mirarte y decirte lo feliz que me hace tenerte en mi vida.' }
    ],

    // Acto IV · Álbum Scrapbook (fotografías reales en assets/img/)
    album: [
        { src: 'assets/img/recuerdo-01.jpeg', tag: 'Capítulo I', caption: 'Una de las razones por las que hoy celebro tanto tu vida.' },
        { src: 'assets/img/recuerdo-02.jpeg', tag: 'Instante', caption: 'Contigo hasta los días normales se vuelven favoritos.' },
        { src: 'assets/img/recuerdo-03.jpeg', tag: 'Sonrisas', caption: 'Esa sonrisa que me arregla cualquier tarde.' },
        { src: 'assets/img/recuerdo-04.jpeg', tag: 'Complicidad', caption: 'Pequeñas aventuras que solo nosotros entendemos.' },
        { src: 'assets/img/recuerdo-05.jpeg', tag: 'Cercanía', caption: 'Mi lugar favorito siempre termina siendo a tu lado.' },
        { src: 'assets/img/recuerdo-06.jpeg', tag: 'Recuerdo', caption: 'Momentos que guardo como un tesoro.' },
        { src: 'assets/img/recuerdo-07.jpeg', tag: 'Nosotros', caption: 'Qué bonito ha sido caminar contigo este año.' },
        { src: 'assets/img/recuerdo-08.jpeg', tag: 'Luz', caption: 'Tu esencia hace que todo se sienta más cálido.' },
        { src: 'assets/img/recuerdo-09.jpeg', tag: 'Aventura', caption: 'Por todas las salidas y planes que aún nos esperan.' },
        { src: 'assets/img/recuerdo-10.jpeg', tag: 'Detalle', caption: 'Cada foto contigo cuenta una pequeña historia.' },
        { src: 'assets/img/recuerdo-11.jpeg', tag: 'Alegría', caption: 'Celebrarte hoy es celebrar todo lo bonito que eres.' },
        { src: 'assets/img/recuerdo-12.jpeg', tag: 'Equipo', caption: 'Siempre del mismo lado, cuidándonos el corazón.' },
        { src: 'assets/img/recuerdo-13.jpeg', tag: '23 Años', caption: 'Que esta nueva vuelta al sol te abrace bonito.' },
        { src: 'assets/img/recuerdo-14.jpeg', tag: 'Siempre tú', caption: 'Feliz cumpleaños, mi niña hermosa.' }
    ],

    // Acto V · Carta de cumpleaños (puedes editar libremente cualquier párrafo)
    letter: {
        title: 'Feliz cumpleaños número 23, Corazón',
        paragraphs: [
            '<strong>¡Feliz cumpleaños, mi niña hermosa!</strong>',
            'Hoy es tu día, el día en que celebramos que hace 23 años llegaste al mundo para hacerlo un lugar mucho más bonito. Quise prepararte este pequeño universo porque mereces sentirte celebrada, consentida y recordada de una manera especial desde el primer momento.',
            'Admiro muchísimo la mujer en la que te has convertido: tu fuerza, tu sensibilidad, tus sueños, tu forma de ver la vida y esa luz tan tuya que se nota en cada detalle. Me llena de orgullo verte crecer, luchar por tus metas y conservar ese corazón tan bonito que tienes.',
            'Gracias por permitirme acompañarte en este nuevo capítulo de tu vida. Poder celebrar tus 23 años contigo, escuchar tu risa, abrazarte y compartir nuestros días es algo que valoro más de lo que las palabras alcanzan a explicar.',
            'Para esta nueva vuelta al sol te deseo salud, calma, sueños cumplidos, viajes inolvidables, abrazos que reconforten y muchísimos motivos para sonreír. Y si la vida me lo permite, quiero seguir aquí a tu lado, celebrándote en cada paso y creando recuerdos nuevos contigo.',
            '<strong>Que tus 23 años sean luminosos, felices y tan especiales como tú, mi amor. Te amo muchísimo, Corazón.</strong>'
        ],
        signature: 'Con todo mi amor,<br>Tu niño.'
    }
};

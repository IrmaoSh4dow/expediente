export const suspects = [
  {
    id: 'mateo',
    name: 'Mateo Herrera',
    age: 34,
    role: 'Pianista',
    relation: 'Amigo antiguo de Isabella',
    wardrobe: 'Smoking de seda negra. Nada de lana.',
    personality:
      'Habla bajo, como si todavía estuviera midiendo un compás. Es orgulloso y tierno a la vez. No adorna lo que vio.',
    motive:
      'Hace años quiso a Isabella y ella eligió conservar solo la amistad. En la casa se murmura que esta velada le dolía más de lo que admite.',
    alibi: 'Al piano, de 20:40 a 20:58, con invitados apoyados en el instrumento.',
    questions: [
      {
        id: 'mateo-relacion',
        prompt: '¿Qué le une a Isabella?',
        answer:
          'Hace años le escribí más cartas de las que ella podía responder. Isabella fue amable y precisa: quería mi amistad, no una promesa. Esta noche toco porque me lo pidió, y porque todavía me importa que su casa suene bien. No he venido a reclamar nada.',
        tone: 'warm',
      },
      {
        id: 'mateo-alibi',
        prompt: '¿Dónde estuvo mientras ella salía del salón principal?',
        answer:
          'En el piano. El programa dice «Nocturno» y empecé a las 20:40. Tres invitados estaban apoyados en el extremo del instrumento. No me levanté hasta el último compás, a las 20:58. Un pianista puede esconder muchas cosas, menos una ausencia en medio de una pieza lenta.',
        tone: 'steady',
      },
      {
        id: 'mateo-vio',
        prompt: '¿Notó algo extraño en Isabella antes de tocar?',
        answer:
          'A las 20:28 estaba pálida junto a la puerta del jardín. El doctor Vargas le ofreció un vaso pequeño y le dijo que era para el mareo del mar. Ella bebió. A las 20:40 me pidió que empezara. A mitad del nocturno se llevó la mano a la sien y caminó hacia el salón de música. Yo no podía dejar el piano. La encontré a las 21:02, dormida, sin el collar. Respiraba. El reloj de la mesa marcaba las 20:47, y eso me desconcertó: yo la vi entrar casi a esa hora, ya mareada. Alguien dejó el tiempo demasiado redondo.',
        tone: 'steady',
        reveals: 'testimonio-mateo',
      },
      {
        id: 'mateo-toco',
        prompt: '¿Tocó el reloj, el collar o los guantes?',
        answer:
          'No. Me arrodillé, comprobé que respirara y llamé a los demás. Tenía miedo de mover siquiera el chal. Si algo quedó fuera de sitio, no fueron mis manos.',
        tone: 'warm',
      },
    ],
  },
  {
    id: 'clara',
    name: 'Clara Duval',
    age: 29,
    role: 'Joyera',
    relation: 'Mejor amiga de Isabella',
    wardrobe: 'Vestido de seda color champán. Sin lana gris.',
    personality:
      'Precisa, brillante y un poco soberbia. Distingue un cierre de un pretexto a la primera frase.',
    motive:
      'Restauró el cierre del collar y esperaba ver su nombre en el programa. Discutieron por ese crédito la semana pasada.',
    alibi: 'En el jardín, con los primos Rosales, desde las 20:35.',
    questions: [
      {
        id: 'clara-relacion',
        prompt: '¿Qué lugar ocupa usted en esta casa?',
        answer:
          'Isabella es mi amiga desde el colegio. La zafiro es de su madre; yo solo restauré el cierre la primavera pasada. Me habría gustado ver mi nombre en el programa. Discutimos por eso. No se roba un collar por una línea de crédito en una invitación.',
        tone: 'steady',
      },
      {
        id: 'clara-jardin',
        prompt: '¿Puede demostrarme dónde estuvo después de las 20:30?',
        answer:
          'En el jardín, con los primos Rosales. Seguían allí cuando fuimos a comprobarlo: dicen que no me separé de la fuente entre las 20:35 y el momento en que la casa se inquietó. Hablábamos de un encargo. Puedo ser soberbia, detective. No invisible.',
        tone: 'steady',
        reveals: 'coartada-clara',
      },
      {
        id: 'clara-valor',
        prompt: '¿Alguien le preguntó cuánto vale la Lágrima de Serena?',
        answer:
          'El doctor Vargas, hace tres semanas, en la terraza. Lo llamó curiosidad por el seguro. Le dije una cifra alta y me quedó una inquietud. Esta noche, a las 20:15, vi el collar en el salón, dejé un boceto sobre el piano y me fui. El cierre tiene una raya diminuta que solo quien lo restauró conoce. Y esa carta anónima… yo no escribiría «precio» ni «lo prestado». Diría «el engaste». Quien la redactó imita un motivo que no entiende. La tinta, además, es de pluma de consultorio. Yo uso negro. Isabella, sepia.',
        tone: 'slip',
        reveals: 'testimonio-clara',
      },
      {
        id: 'clara-cierre',
        prompt: '¿El cierre pudo abrirlo cualquiera?',
        answer:
          'Cualquiera con calma y dos manos. No hace falta ser joyera. Hace falta que la persona que lo lleva no esté despierta para impedirlo. Eso es lo que me inquieta: no rompieron nada. Lo desabrocharon.',
        tone: 'steady',
      },
    ],
  },
  {
    id: 'julian',
    name: 'Julián Serra',
    age: 41,
    role: 'Administrador de la villa',
    relation: 'Hermano de Isabella',
    wardrobe: 'Traje azul marino, de paño fino. No es lana gris.',
    personality:
      'Controlado, protector y cansado. Responde como quien lleva meses cuadrando números a solas.',
    motive:
      'El patrimonio arrastra deudas. Un collar como la Lágrima de Serena cubriría más de una firma pendiente.',
    alibi: 'En el estudio desde las 20:42, según el libro de Simón.',
    questions: [
      {
        id: 'julian-relacion',
        prompt: '¿Qué administra usted en Villa Serena?',
        answer:
          'La casa, las cuentas y los silencios de la familia. Isabella y yo heredamos esto juntos. Ella pone la luz; yo, los números. Esta temporada los números han sido malos. Lo digo antes de que lo encuentre en un cajón.',
        tone: 'slip',
      },
      {
        id: 'julian-estudio',
        prompt: '¿Revisamos el estudio?',
        answer:
          'Hágalo. El libro del personal está sobre el escritorio: Simón anotó «Serra — estudio — 20:42» con su lápiz corto. No salí hasta que oí voces en el pasillo, pasadas las nueve. Y ya que está mirando: esta mañana firmé un préstamo con el cuadro Marina nº 3 como garantía. Isabella puso sus iniciales al margen. Iba a contárselo a los invitados nunca. Escondía la vergüenza, no un robo.',
        tone: 'slip',
        reveals: 'documento-prestamo',
      },
      {
        id: 'julian-collar',
        prompt: '¿Pensó en vender el collar?',
        answer:
          'Pensé en vender un cuadro. Nunca la Lágrima. Era de nuestra madre. Isabella me habría perdonado una deuda. No me habría perdonado ese cierre abierto.',
        tone: 'warm',
      },
      {
        id: 'julian-emilio',
        prompt: '¿Isabella le pidió hablar de algo después de la fiesta?',
        answer:
          'En el desayuno dijo: «Después de la velada tenemos que hablar de las recetas de Emilio». Creí que se refería a las cuentas del médico de la casa. No pregunté. Hoy esa frase me suena distinta.',
        tone: 'slip',
      },
    ],
  },
  {
    id: 'camila',
    name: 'Camila Ríos',
    age: 26,
    role: 'Asistente personal',
    relation: 'Trabaja para Isabella desde hace ocho meses',
    wardrobe: 'Vestido crema, ligero. Sin chaqueta de lana.',
    personality:
      'Observadora, imaginativa y mala ocultando un temblor en la voz. Cuida los detalles y a veces se queda con uno.',
    motive:
      'Isabella estaba a punto de descubrir que copiaba cartas privadas para una novela. Perder el puesto le daba miedo.',
    alibi: 'En la cocina con Doña Rosa entre las 20:50 y las 21:10.',
    questions: [
      {
        id: 'camila-relacion',
        prompt: '¿Qué hace usted para Isabella?',
        answer:
          'Llevo ocho meses ordenando su correspondencia, sus citas y sus listas. También escribo. Ella lo sabe a medias. Me llama «la chica de las libretas». Esta noche me pidió que todo saliera perfecto. Yo quería lo mismo, por razones que no son idénticas a las suyas.',
        tone: 'slip',
      },
      {
        id: 'camila-cocina',
        prompt: '¿Dónde estuvo entre las 20:50 y las 21:10?',
        answer:
          'En la cocina. Si baja conmigo verá la pizarra de Doña Rosa: «Camila — bandejas — no la dejen escapar». Estuve con las manos en el azúcar desde antes del postre hasta que se oyó el revuelo. Rosa no es una mujer a la que se le mienta con un delantal.',
        tone: 'steady',
        reveals: 'coartada-camila',
      },
      {
        id: 'camila-salon',
        prompt: '¿Entró al salón de música durante la velada?',
        answer:
          'No. La vestí a las 19:10, en su cuarto, y después me mantuve entre el pasillo y la cocina. No volví a ese salón.',
        tone: 'slip',
      },
      {
        id: 'camila-carta',
        prompt: '¿Sacó algún papel del escritorio de Isabella?',
        answer:
          'Se queda callada demasiado tiempo. Luego saca el papel de la libreta. «Fue a las 19:50. Entré, lo vi y me lo llevé. Era una escena perfecta para mi novela. El collar seguía en su cuello: ella estaba abajo, recibiendo. El reloj caminaba. No había ningún frasco.» La carta es de Isabella, dirigida al Colegio de Médicos. Dice que mañana denunciará al doctor Vargas por administrar sedantes a personas que no los pidieron, y que esta noche, si él insiste con el tónico, lo rechazará. Camila baja la voz: «La carta dice que iba a rechazarlo. No dice que lo consiguiera.»',
        tone: 'slip',
        reveals: 'carta-isabella',
        contradicts: 'camila-salon',
      },
    ],
  },
  {
    id: 'vargas',
    name: 'Emilio Vargas',
    age: 52,
    role: 'Médico de la familia',
    relation: 'Invitado de confianza desde hace veinte años',
    wardrobe: 'Chaqueta de lana gris y corbata salvia. Lleva pluma en el bolsillo interior.',
    personality:
      'Cortés, pausado, difícil de interrumpir. Elige cada palabra como quien dosifica una gota.',
    motive:
      'Según la casa, ninguno. Según los cajones, Isabella quería hablar de sus recetas al día siguiente.',
    alibi: 'En la biblioteca, atendiendo el dolor de cabeza de Don Alonso.',
    questions: [
      {
        id: 'vargas-papel',
        prompt: '¿Cuál fue su papel esta noche?',
        answer:
          'El de siempre. Médico de la familia y, creo, un invitado agradecido. Veinte años entrando en esta casa sin llamar dos veces. Isabella estaba nerviosa por la velada: el mar, el calor de los faroles, tanta gente. Nada que un poco de calma no arreglara.',
        tone: 'steady',
      },
      {
        id: 'vargas-biblioteca',
        prompt: '¿Dónde estuvo entre las 20:30 y las 21:10?',
        answer:
          'En la biblioteca, con Don Alonso. Le dolía la cabeza. Compresas frías, poca luz, ninguna heroicidad. Él podrá decírselo.',
        tone: 'steady',
      },
      {
        id: 'vargas-alonso',
        prompt: 'Don Alonso está despierto. ¿Le preguntamos juntos?',
        answer:
          'Alonso se sonroja. Se quedó dormido casi enseguida y solo abrió los ojos cuando la casa se movió. No puede jurar ni un minuto. Vargas ajusta el reloj de pulsera y añade, demasiado tarde: «Salí un momento a tomar aire. Un médico también se cansa.»',
        tone: 'slip',
        reveals: 'laguna-vargas',
      },
      {
        id: 'vargas-vaso',
        prompt: '¿Le ofreció un vaso a Isabella?',
        answer:
          'Agua de azahar. Nada más. Se lo aceptó junto a la puerta del jardín, cerca de las ocho y media. Si una carta dice que pensaba rechazarlo, las cartas dicen lo que una persona desea, no lo que hace cuando le tiembla el pulso.',
        tone: 'slip',
      },
      {
        id: 'vargas-vial',
        prompt: 'Este vial lleva su nombre y el mismo aroma que los guantes. ¿Cómo llegó bajo el diván?',
        answer:
          'Se me perdió hace días. Cualquiera pudo recogerlo de mi maletín. La valeriana es un remedio de abuela, no un plan. Y yo no estuve junto a ese diván.',
        tone: 'slip',
        requires: 'vial',
        contradicts: 'vargas-vaso',
      },
      {
        id: 'vargas-niega',
        prompt: '¿Preguntó alguna vez el valor del collar?',
        answer:
          'Qué idea. Soy médico, no tasador. No hablo de precios en las terrazas.',
        tone: 'slip',
      },
      {
        id: 'vargas-precio',
        prompt: 'Clara recuerda la cifra que usted le pidió hace tres semanas. ¿La repetimos?',
        answer:
          'Fue una conversación casual. El seguro de una casa como esta es un tema de sobremesa. Repetir una cifra no abre un cierre ni duerme a una anfitriona.',
        tone: 'slip',
        requires: 'testimonio-clara',
        contradicts: 'vargas-niega',
      },
      {
        id: 'vargas-reloj',
        prompt: 'El reloj del salón está detenido a las 20:47. ¿Lo tocó usted?',
        answer:
          'Entré al salón cuando ya había gente, cerca de las 21:10. Ella dormía. El collar no estaba. No muevo relojes ajenos. La hora, si se detuvo, se detuvo sola.',
        tone: 'steady',
      },
    ],
  },
];

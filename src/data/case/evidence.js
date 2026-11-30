export const evidenceCatalog = [
  {
    id: 'carta-anonima',
    name: 'Carta sin firma',
    kind: 'documento',
    icon: 'mail',
    origin: 'Atril del piano',
    importance: 'Relevante',
    description:
      'Un papel sin firma, dejado donde Isabella no escribe. Dice: «Lo que brilla no siempre fue un regalo. A la hora que marque el reloj, lo prestado vuelve a quien sabe su precio.» La letra está disimulada. La tinta es de un azul muy cargado, propia de una pluma de consultorio.',
    relates:
      'Intenta culpar a quien conoce el valor de la joya. La tinta es la misma mancha de los guantes.',
  },
  {
    id: 'reloj',
    name: 'Reloj detenido a las 20:47',
    kind: 'objeto',
    icon: 'clock',
    origin: 'Mesa junto al diván',
    importance: 'Decisiva',
    description:
      'El reloj de bolsillo de Isabella. La corona está extraída, como si alguien lo hubiera parado a propósito. Las agujas, inmóviles, marcan las 20:47 en punto. En la corona queda un rastro resbaladizo, de glicerina de botiquín.',
    relates:
      'Fabrica una hora cómoda. Choca con el momento en que Mateo vio a Isabella ya mareada.',
  },
  {
    id: 'fotografia',
    name: 'Fotografía con nota al dorso',
    kind: 'documento',
    icon: 'image',
    origin: 'Repisa de la chimenea',
    importance: 'Decisiva',
    description:
      'Isabella y su madre, el día en que la zafiro cambió de cuello. Al dorso, a lápiz y con prisa: «Emilio insiste con el tónico. Si lo hace esta noche, mañana hablaré. No pienso callar lo de las recetas. — I.»',
    relates:
      'Es el motivo, escrito por la propia Isabella horas antes de la velada. La carta recuperada dice lo mismo con más formalidad.',
  },
  {
    id: 'guantes',
    name: 'Guantes de seda',
    kind: 'objeto',
    icon: 'fingerprint',
    origin: 'Brazo del diván',
    importance: 'Decisiva',
    description:
      'Guantes de seda marfil. En la mano derecha hay tinta azul muy cargada sobre las yemas y un hilo de lana gris atrapado en la costura. Huelen a valeriana. La lana es de abrigo, no de la seda de una etiqueta de gala.',
    relates:
      'Isabella sujetó a quien tenía delante. La lana gris y la tinta de consultorio reducen la sala a una sola chaqueta.',
  },
  {
    id: 'vial',
    name: 'Vial de valeriana',
    kind: 'objeto',
    icon: 'flask',
    origin: 'Bajo el diván',
    importance: 'Decisiva',
    description:
      'Un frasco ámbar, vacío y todavía húmedo, escondido contra el zócalo. La etiqueta rota alcanza a leerse: «Valeriana — consulta E. Varg…». El aroma es el mismo de los guantes.',
    relates:
      'Identifica el sedante y el consultorio del que salió. Quien dice que se le perdió tiene que explicar el vaso de las 20:28.',
  },
  {
    id: 'testimonio-mateo',
    name: 'Testimonio de Mateo Herrera',
    kind: 'testimonio',
    icon: 'quote',
    origin: 'Interrogatorio',
    importance: 'Decisiva',
    description:
      'A las 20:28 vio a Vargas ofrecer a Isabella un vaso «para el mareo del mar». Ella bebió. A las 20:40 empezó el nocturno y no se levantó hasta las 20:58; tres invitados estaban junto al piano. A mitad de la pieza ella caminó hacia el salón, mareada. Mateo la encontró a las 21:02, dormida y sin el collar. El reloj ya marcaba las 20:47, una hora demasiado redonda.',
    relates:
      'Ata el vaso a la mano de Vargas y desmonta la hora del reloj. También sostiene su propia coartada.',
  },
  {
    id: 'testimonio-clara',
    name: 'Testimonio de Clara Duval',
    kind: 'testimonio',
    icon: 'quote',
    origin: 'Interrogatorio',
    importance: 'Relevante',
    description:
      'Hace tres semanas, en la terraza, Vargas le preguntó el precio de la Lágrima «por el seguro». A las 20:15 ella vio el collar, dejó un boceto y se fue. Dice que jamás escribiría «precio» ni «lo prestado»: hablaría del engaste. La tinta de la carta anónima no es la suya ni la de Isabella.',
    relates:
      'Muestra que el robo se pensó antes, y que el anónimo imita un motivo que no entiende.',
  },
  {
    id: 'coartada-clara',
    name: 'Coartada del jardín',
    kind: 'coartada',
    icon: 'file',
    origin: 'Jardín, con los primos Rosales',
    importance: 'Contextual',
    description:
      'Los primos Rosales confirman que Clara no se separó de la fuente entre las 20:35 y el revuelo de la casa. Hablaban de un encargo. No es una prueba contra nadie: explica dónde estaba ella.',
    relates: 'Aparta a Clara de la hora del robo. No señala al responsable.',
  },
  {
    id: 'documento-prestamo',
    name: 'Préstamo y libro del estudio',
    kind: 'coartada',
    icon: 'file',
    origin: 'Estudio de Julián',
    importance: 'Contextual',
    description:
      'El libro del personal, escrito por Simón, anota «Serra — estudio — 20:42». Junto a él hay un préstamo firmado esa misma mañana, con el cuadro Marina nº 3 como garantía y las iniciales de Isabella al margen. La deuda existe. El collar no era el plan con el que pensaba pagarla.',
    relates: 'Explica el nerviosismo de Julián y lo sitúa fuera del salón. No acusa a Vargas.',
  },
  {
    id: 'coartada-camila',
    name: 'Pizarra de la cocina',
    kind: 'coartada',
    icon: 'file',
    origin: 'Cocina de Doña Rosa',
    importance: 'Contextual',
    description:
      'La pizarra de Doña Rosa dice: «Camila — bandejas — no la dejen escapar». Estuvo en la cocina desde antes del postre hasta el revuelo. Sirve para situarla, no para acusar a otra persona.',
    relates: 'Cierra la hora de Camila. Su otro secreto ocurrió antes, a las 19:50.',
  },
  {
    id: 'carta-isabella',
    name: 'Borrador de Isabella',
    kind: 'documento',
    icon: 'pen',
    origin: 'Libreta de Camila',
    importance: 'Relevante',
    description:
      'Carta inconclusa de Isabella al Colegio de Médicos de Maravella. Anuncia que denunciará a Emilio Vargas por administrar sedantes a personas que no los solicitaron, y que esa noche, si él insiste con el tónico, lo rechazará. Camila la tomó a las 19:50, cuando el collar aún estaba en su sitio y el reloj caminaba.',
    relates:
      'Confirma el motivo de la fotografía y demuestra que el salón, a esa hora, todavía estaba intacto.',
  },
  {
    id: 'laguna-vargas',
    name: 'Laguna de la biblioteca',
    kind: 'testimonio',
    icon: 'quote',
    origin: 'Don Alonso, delante de Vargas',
    importance: 'Relevante',
    description:
      'Don Alonso se durmió casi enseguida en la biblioteca y solo abrió los ojos cuando la casa se inquietó. No puede jurar ni un minuto de la coartada. Vargas, tarde, admite que salió «un momento a tomar aire».',
    relates:
      'Deja sin testigo el tramo en el que ocurrió el robo. Encaja con la pregunta por el precio que recuerda Clara.',
  },
];

export const dedication = {
  kicker: 'Para Valentina',
  title: 'LOVE CASE',
  tagline: 'Un misterio preparado especialmente para ti.',
  body: 'Mi querida Valentina, he preparado algo diferente para ti. Esta vez no quiero que simplemente leas una historia, quiero que te conviertas en su protagonista. Necesitarás observar, investigar y confiar en tu intuición. ¿Estás preparada, detective?',
  signature: 'Con amor, Luke.',
  farewell: [
    'Tal vez este caso tenía un culpable, pero hay algo que nunca estuvo en duda: mi corazón siempre ha sabido a quién elegir.',
    'Gracias por aceptar esta pequeña aventura que preparé para ti.',
  ],
  closing: 'Te amo, Valentina.',
  sign: 'Luke',
};

export const caseMeta = {
  number: 'LC-VII-014',
  title: 'El silencio del salón de música',
  difficulty: 'Intermedia',
  date: '14 de febrero',
  place: 'Villa Serena, Maravella',
  detective: 'Valentina',
  summary:
    'En la noche del 14 de febrero, Villa Serena abre sus puertas a la velada de invierno. Isabella Marín, dueña de la casa, lleva al cuello la Lágrima de Serena: el collar de su madre, una zafiro pálida que no se quita en las grandes noches. Cerca de las nueve la encuentran dormida en el salón de música. Respira con calma. No hay forcejeo ni daño. Alguien le dio un sedante leve y, mientras dormía, desabrochó el collar. Cinco personas pudieron entrar en ese salón. Todas tienen algo que ocultar. Ninguna, a simple vista, tiene las manos sobre la joya.',
  victim: {
    name: 'Isabella Marín',
    note: 'Ilesa. Despertó en el diván sin recordar el momento en que le quitaron el collar. El crimen es el robo y el sedante que no pidió.',
  },
};

export const hints = [
  'Mateo no miente sobre la hora en que Isabella se sintió mal. Compara esa hora con la del reloj del salón.',
  'La tinta de la carta anónima no es de Isabella ni de la joyera. Busca el mismo color en algo que ella llegó a tocar.',
  'Dos personas esconden algo. Una esconde un texto. La otra temía que Isabella hablara al día siguiente. Solo una de esas dos necesitaba el collar.',
];

export const motives = [
  {
    id: 'celos',
    label: 'Celos de un amor que Isabella no eligió',
  },
  {
    id: 'deuda',
    label: 'Salvar el patrimonio familiar de las deudas',
  },
  {
    id: 'diseno',
    label: 'Reclamar la joya por una disputa de autoría',
  },
  {
    id: 'novela',
    label: 'Conseguir una escena dramática para una novela',
  },
  {
    id: 'silenciar',
    label: 'Evitar una denuncia y vender el collar antes de huir',
  },
];

export const solution = {
  culpritId: 'vargas',
  motiveId: 'silenciar',
  keyEvidence: ['vial', 'guantes', 'reloj', 'fotografia', 'testimonio-mateo'],
  supportingEvidence: [
    'carta-anonima',
    'testimonio-clara',
    'carta-isabella',
    'laguna-vargas',
  ],
  misleadingEvidence: ['coartada-clara', 'documento-prestamo', 'coartada-camila'],
};

export const timeline = [
  {
    id: 't-apertura',
    time: '19:00',
    text: 'Empieza la velada de invierno. Isabella luce la Lágrima de Serena.',
    requires: null,
  },
  {
    id: 't-carta',
    time: '19:50',
    text: 'Camila entra al salón vacío y se lleva un borrador. El collar sigue en el cuello de Isabella, que está abajo. El reloj aún camina. No hay ningún frasco.',
    requires: 'carta-isabella',
  },
  {
    id: 't-clara',
    time: '20:15',
    text: 'Clara revisa el collar, deja un boceto sobre el piano y se marcha al jardín.',
    requires: 'testimonio-clara',
  },
  {
    id: 't-vaso',
    time: '20:28',
    text: 'Junto a la puerta del jardín, Vargas ofrece a Isabella un vaso pequeño. Ella bebe y palidece.',
    requires: 'testimonio-mateo',
  },
  {
    id: 't-nocturno',
    time: '20:40',
    text: 'Mateo empieza el nocturno. A mitad de la pieza, Isabella camina hacia el salón, mareada.',
    requires: 'testimonio-mateo',
  },
  {
    id: 't-estudio',
    time: '20:42',
    text: 'Simón anota la entrada de Julián al estudio. No sale hasta después de las nueve.',
    requires: 'documento-prestamo',
  },
  {
    id: 't-reloj',
    time: '20:47',
    text: 'El reloj del salón queda detenido en esta hora exacta. La corona fue extraída: alguien paró el tiempo a propósito.',
    requires: 'reloj',
  },
  {
    id: 't-cocina',
    time: '20:50',
    text: 'La pizarra de Doña Rosa sitúa a Camila en la cocina, con las bandejas del postre.',
    requires: 'coartada-camila',
  },
  {
    id: 't-halla',
    time: '21:02',
    text: 'Mateo encuentra a Isabella dormida. Respira. El collar ya no está.',
    requires: 'testimonio-mateo',
  },
  {
    id: 't-alonso',
    time: '20:30 – 21:10',
    text: 'Vargas dice haber estado en la biblioteca. Don Alonso se durmió enseguida y no puede confirmar ni un minuto.',
    requires: 'laguna-vargas',
  },
];

export const resolution = {
  title: 'La hora que alguien dejó demasiado redonda',
  successLead:
    'Lo viste. Entre coartadas amables y un anónimo escrito para confundir, seguiste el sedante, la tinta y el miedo de quien iba a ser descubierto al día siguiente.',
  partialLead:
    'Señalaste a la persona correcta. La noche encaja contigo, aunque el expediente todavía tenía piezas que no llegaste a poner sobre la mesa.',
  failLead:
    'Cerraste el expediente mirando hacia otra parte. La casa, en cambio, había guardado el orden exacto de la noche.',
  paragraphs: [
    'Tres semanas antes de la velada, Emilio Vargas le preguntó a Clara cuánto valía la Lágrima de Serena. Lo llamó curiosidad por el seguro. Lo que de verdad lo apuraba era otra cosa: Isabella había decidido denunciarlo por administrar sedantes a personas que no los habían pedido.',
    'Ella lo dejó escrito dos veces. Al dorso de la fotografía de su madre, y en un borrador para el Colegio de Médicos. En esa carta decía que, si él insistía con el tónico, lo rechazaría. A las 20:28, junto a la puerta del jardín y sin nadie que le sostuviera la mirada, aceptó el vaso. Fue su único tropiezo de la noche.',
    'Se mareó durante el nocturno de Mateo y llegó al salón apenas sosteniéndose. Vargas la siguió. Isabella alcanzó a sujetarle la manga: la tinta de su pluma y un hilo de lana gris quedaron en el guante. Luego se durmió. Él desabrochó el collar, detuvo el reloj a las 20:47 para fabricarse una hora, y dejó una carta anónima empujando las sospechas hacia Clara. El vial rodó bajo el diván.',
    'Mateo estuvo al piano desde las 20:40 hasta las 20:58. Clara, en el jardín con los primos Rosales. Julián, en el estudio, donde Simón anotó las 20:42: su deuda era real, pero esa misma mañana ya había firmado un préstamo sobre un cuadro, no sobre la joya. Camila pasó el final de la noche en la cocina. Antes, a las 19:50, había robado un papel para su novela. Un papel, no el collar.',
    'Don Alonso, la coartada de Vargas, se había dormido. No podía confirmar ni un minuto. El collar iba a venderse lejos de Maravella, y la denuncia iba a quedar en silencio. Isabella despertó ilesa, sin la Lágrima de Serena y sin el recuerdo de la mano que la desabrochó.',
  ],
};

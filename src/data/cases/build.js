import { cast } from '../dedication.js';

const layouts = {
  salon: [
    { x: 64, y: 44 },
    { x: 88, y: 64 },
    { x: 18, y: 33 },
    { x: 23, y: 74 },
    { x: 22, y: 82, hidden: true },
  ],
  study: [
    { x: 56, y: 50 },
    { x: 82, y: 38 },
    { x: 20, y: 32 },
    { x: 40, y: 68 },
    { x: 46, y: 80, hidden: true },
  ],
  terrace: [
    { x: 58, y: 62 },
    { x: 80, y: 44 },
    { x: 22, y: 38 },
    { x: 36, y: 68 },
    { x: 50, y: 78, hidden: true },
  ],
};

export function buildCase(spec) {
  const suspects = spec.suspects.map((person) => {
    const base = cast[person.id];
    if (!base) throw new Error(`Reparto desconocido: ${person.id}`);
    return { ...base, ...person, name: base.name, age: base.age };
  });

  const points = layouts[spec.sceneKind];
  if (!points || spec.scene.length !== points.length) {
    throw new Error(`Escena mal armada: ${spec.id}`);
  }

  const sceneObjects = spec.scene.map((object, index) => ({
    ...object,
    ...points[index],
    hidden: Boolean(points[index].hidden),
  }));

  return {
    id: spec.id,
    sceneKind: spec.sceneKind,
    nudge: spec.nudge,
    meta: {
      id: spec.id,
      number: spec.number,
      title: spec.title,
      difficulty: spec.difficulty,
      date: spec.date,
      place: spec.place,
      detective: 'Valentina',
      summary: spec.summary,
      victim: spec.victim,
      sceneCaption: spec.sceneCaption,
    },
    hints: spec.hints,
    motives: spec.motives,
    solution: spec.solution,
    timeline: spec.timeline,
    resolution: spec.resolution,
    suspects,
    evidenceCatalog: spec.evidence,
    sceneObjects,
    connections: spec.connections,
    getEvidence(id) {
      return spec.evidence.find((item) => item.id === id) ?? null;
    },
    getSuspect(id) {
      return suspects.find((item) => item.id === id) ?? null;
    },
    getMotive(id) {
      return spec.motives.find((item) => item.id === id) ?? null;
    },
    matchConnection(a, b) {
      return (
        spec.connections.find(
          (link) => (link.a === a && link.b === b) || (link.a === b && link.b === a),
        ) ?? null
      );
    },
  };
}

export function assertCase(file) {
  const ids = new Set(file.evidenceCatalog.map((item) => item.id));
  const suspectIds = new Set(file.suspects.map((person) => person.id));
  const label = file.meta.number;

  if (!suspectIds.has(file.solution.culpritId)) {
    throw new Error(`${label}: culpable desconocido`);
  }
  if (!file.motives.some((motive) => motive.id === file.solution.motiveId)) {
    throw new Error(`${label}: motivo desconocido`);
  }
  if (file.suspects.length < 4 || file.suspects.length > 5) {
    throw new Error(`${label}: hacen falta 4 o 5 sospechosos`);
  }

  for (const id of [
    ...file.solution.keyEvidence,
    ...file.solution.supportingEvidence,
    ...file.solution.misleadingEvidence,
  ]) {
    if (!ids.has(id)) throw new Error(`${label}: prueba ${id}`);
  }

  for (const person of file.suspects) {
    const qids = new Set(person.questions.map((question) => question.id));
    if (person.questions.length < 3) throw new Error(`${label}: pocas preguntas de ${person.name}`);
    for (const question of person.questions) {
      if (question.reveals && !ids.has(question.reveals)) {
        throw new Error(`${label}: revelación ${question.id}`);
      }
      if (question.requires && !ids.has(question.requires)) {
        throw new Error(`${label}: requisito ${question.id}`);
      }
      if (question.contradicts && !qids.has(question.contradicts)) {
        throw new Error(`${label}: contradicción ${question.id}`);
      }
    }
  }

  for (const link of file.connections) {
    if (!ids.has(link.a) || !ids.has(link.b)) throw new Error(`${label}: hilo ${link.id}`);
  }
  for (const event of file.timeline) {
    if (event.requires && !ids.has(event.requires)) throw new Error(`${label}: hora ${event.id}`);
  }
  for (const object of file.sceneObjects) {
    if (!ids.has(object.evidenceId)) throw new Error(`${label}: objeto ${object.id}`);
  }
  if (!ids.has(file.nudge.evidenceId)) throw new Error(`${label}: brillo`);
}

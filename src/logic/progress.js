export function investigationProgress(slice, file) {
  if (!file) {
    return { value: 0, clues: 0, clueTotal: 0, asked: 0, questionsTotal: 0, scene: 0, sceneTotal: 0 };
  }
  const clueTotal = file.evidenceCatalog.length;
  const questionsTotal = file.suspects.reduce((total, person) => total + person.questions.length, 0);
  const asked = Object.values(slice.asked ?? {}).reduce(
    (total, list) => total + (Array.isArray(list) ? list.length : 0),
    0,
  );
  const clues = (slice.discovered?.length ?? 0) / clueTotal;
  const questions = questionsTotal ? asked / questionsTotal : 0;
  const scene = (slice.examined?.length ?? 0) / file.sceneObjects.length;
  const value = Math.round((clues * 0.5 + questions * 0.35 + scene * 0.15) * 100);
  return {
    value,
    clues: slice.discovered?.length ?? 0,
    clueTotal,
    asked,
    questionsTotal,
    scene: slice.examined?.length ?? 0,
    sceneTotal: file.sceneObjects.length,
  };
}

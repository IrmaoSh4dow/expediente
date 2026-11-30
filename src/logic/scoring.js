export function rankFor(score, solved) {
  if (!solved) return null;
  if (score >= 92) return 'Detective del Corazón de Oro';
  if (score >= 80) return 'Detective de Primera';
  if (score >= 68) return 'Detective Sagaz';
  if (score >= 55) return 'Detective Constante';
  return 'Detective en Formación';
}

export function evaluateAccusation(accusation, progress, solution, evidenceCount) {
  const selected = accusation.evidenceIds ?? [];
  const suspectOk = accusation.suspectId === solution.culpritId;
  const motiveOk = accusation.motiveId === solution.motiveId;
  const hit = solution.keyEvidence.filter((id) => selected.includes(id));
  const missing = solution.keyEvidence.filter((id) => !selected.includes(id));
  const bad = selected.filter((id) => solution.misleadingEvidence.includes(id));
  const evidencePoints = Math.max(
    0,
    Math.min(30, (hit.length / solution.keyEvidence.length) * 30 - bad.length * 4),
  );
  const evidenceOk = missing.length === 0 && bad.length === 0;
  const discoveryPoints = Math.round((progress.discovered.length / evidenceCount) * 10);
  const linkPoints = Math.min(progress.links.length, 5);
  const hintPenalty = progress.hintsUsed * 5;
  const raw =
    (suspectOk ? 40 : 0) +
    evidencePoints +
    (motiveOk ? 15 : 0) +
    discoveryPoints +
    linkPoints -
    hintPenalty;
  const score = Math.max(0, Math.min(100, Math.round(raw)));
  const perfect = suspectOk && motiveOk && evidenceOk;

  return {
    score,
    suspectOk,
    motiveOk,
    evidenceOk,
    perfect,
    solved: suspectOk,
    hit: hit.length,
    keyTotal: solution.keyEvidence.length,
    missing,
    bad,
    evidencePoints: Math.round(evidencePoints),
    discoveryPoints,
    linkPoints,
    hintPenalty,
    hintsUsed: progress.hintsUsed,
    discovered: progress.discovered.length,
    evidenceCount,
    linksFound: progress.links.length,
    rank: rankFor(score, suspectOk),
  };
}

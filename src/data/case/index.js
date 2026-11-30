import { dedication } from '../dedication.js';
import { assertCase, buildCase } from '../cases/build.js';
import { storiesA } from '../cases/storiesA.js';
import { storiesB } from '../cases/storiesB.js';
import { storiesC } from '../cases/storiesC.js';

export { dedication };

export const caseFiles = [...storiesA, ...storiesB, ...storiesC].map(buildCase);

const byId = new Map(caseFiles.map((file) => [file.id, file]));

export function getCase(id) {
  return byId.get(id) ?? null;
}

export function assertAllCases() {
  if (caseFiles.length < 10) {
    throw new Error(`Hacen falta al menos 10 casos y hay ${caseFiles.length}`);
  }
  const numbers = new Set();
  for (const file of caseFiles) {
    if (numbers.has(file.meta.number)) throw new Error(`Número repetido: ${file.meta.number}`);
    numbers.add(file.meta.number);
    assertCase(file);
    const labels = file.motives.map((motive) => motive.label);
    if (new Set(labels).size !== labels.length) {
      throw new Error(`${file.meta.number}: motivos repetidos`);
    }
  }
}

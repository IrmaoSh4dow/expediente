const KEY = 'lovecase.valentina.v2';

export const blankSlice = () => ({
  tab: 'scene',
  examined: [],
  discovered: [],
  asked: {},
  links: [],
  notes: '',
  hintsUsed: 0,
  nudged: false,
  accusation: null,
  result: null,
});

export const initialState = () => ({
  version: 2,
  phase: 'cover',
  sound: true,
  caseId: null,
  afterTransition: 'archive',
  saves: {},
});

function cleanSlice(data) {
  const base = blankSlice();
  if (!data || typeof data !== 'object') return base;
  return {
    ...base,
    ...data,
    examined: Array.isArray(data.examined) ? data.examined : [],
    discovered: Array.isArray(data.discovered) ? data.discovered : [],
    asked: data.asked && typeof data.asked === 'object' ? data.asked : {},
    links: Array.isArray(data.links) ? data.links : [],
    notes: typeof data.notes === 'string' ? data.notes : '',
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || data.version !== 2) return null;
    const saves = {};
    if (data.saves && typeof data.saves === 'object') {
      for (const [id, slice] of Object.entries(data.saves)) saves[id] = cleanSlice(slice);
    }
    const next = {
      ...initialState(),
      ...data,
      saves,
      caseId: data.caseId ?? null,
    };
    if (next.phase === 'transition') next.phase = next.afterTransition === 'intro' ? 'intro' : 'archive';
    return next;
  } catch {
    return null;
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* El archivo sigue en memoria si el navegador bloquea el almacenamiento. */
  }
}

export function clearState() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* Nada que borrar. */
  }
}

import { useCallback, useEffect, useRef, useState } from 'react';
import { getCase } from '../data/case/index.js';
import { investigationProgress } from '../logic/progress.js';
import { evaluateAccusation } from '../logic/scoring.js';
import { blankSlice, clearState, initialState, loadState, saveState } from '../logic/storage.js';

export function useGame() {
  const boot = useRef(null);
  if (boot.current === null) boot.current = loadState() ?? initialState();

  const [raw, setRaw] = useState(boot.current);
  const [toasts, setToasts] = useState([]);
  const playRef = useRef(() => {});
  const toastTimers = useRef([]);

  const file = getCase(raw.caseId);
  const slice = raw.saves[raw.caseId] ?? blankSlice();
  const foundRef = useRef(new Set(slice.discovered.map((item) => item.id)));
  const linkRef = useRef(new Set(slice.links));
  const hintRef = useRef(slice.hintsUsed);
  const fileRef = useRef(file);
  fileRef.current = file;

  useEffect(() => {
    saveState(raw);
  }, [raw]);

  useEffect(() => {
    const timers = toastTimers.current;
    return () => timers.forEach((timer) => clearTimeout(timer));
  }, []);

  const syncRefs = (nextSlice) => {
    foundRef.current = new Set(nextSlice.discovered.map((item) => item.id));
    linkRef.current = new Set(nextSlice.links);
    hintRef.current = nextSlice.hintsUsed;
  };

  const patch = useCallback((updater) => {
    setRaw((current) => {
      if (!current.caseId) return current;
      const prev = current.saves[current.caseId] ?? blankSlice();
      const nextSlice = updater(prev);
      return {
        ...current,
        saves: { ...current.saves, [current.caseId]: nextSlice },
      };
    });
  }, []);

  const pushToast = useCallback((text, soundName = 'paper') => {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    setToasts((current) => [...current, { id, text }].slice(-3));
    playRef.current(soundName);
    const timer = setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 3400);
    toastTimers.current.push(timer);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const discover = useCallback(
    (id) => {
      if (!id || foundRef.current.has(id)) return false;
      foundRef.current.add(id);
      const evidence = fileRef.current?.getEvidence(id);
      patch((current) => {
        if (current.discovered.some((item) => item.id === id)) return current;
        return { ...current, discovered: [...current.discovered, { id, at: Date.now() }] };
      });
      pushToast(`Pista descubierta · ${evidence?.name ?? 'Nota nueva'}`, 'clue');
      return true;
    },
    [patch, pushToast],
  );

  const start = useCallback(() => {
    setRaw((current) =>
      current.phase === 'cover' ? { ...current, phase: 'transition', afterTransition: 'archive' } : current,
    );
  }, []);

  const finishTransition = useCallback(() => {
    setRaw((current) =>
      current.phase === 'transition' ? { ...current, phase: current.afterTransition || 'archive' } : current,
    );
  }, []);

  const openCase = useCallback((caseId) => {
    setRaw((current) => {
      const nextSlice = current.saves[caseId] ?? blankSlice();
      foundRef.current = new Set(nextSlice.discovered.map((item) => item.id));
      linkRef.current = new Set(nextSlice.links);
      hintRef.current = nextSlice.hintsUsed;
      return {
        ...current,
        caseId,
        phase: 'transition',
        afterTransition: 'intro',
        saves: { ...current.saves, [caseId]: nextSlice },
      };
    });
  }, []);

  const beginCase = useCallback(() => {
    setRaw((current) => ({ ...current, phase: 'game' }));
    patch((current) => ({ ...current, tab: current.tab || 'scene' }));
  }, [patch]);

  const backToArchive = useCallback(() => {
    setRaw((current) => ({ ...current, phase: 'archive' }));
  }, []);

  const setTab = useCallback((tab) => {
    patch((current) => ({ ...current, tab }));
  }, [patch]);

  const toggleSound = useCallback(() => {
    setRaw((current) => ({ ...current, sound: !current.sound }));
  }, []);

  const examine = useCallback(
    (objectId) => {
      const active = fileRef.current;
      const object = active?.sceneObjects.find((item) => item.id === objectId);
      if (!object) return;
      const already = slice.examined.includes(objectId);
      const examinedCount = already ? slice.examined.length : slice.examined.length + 1;
      const shouldNudge =
        !slice.nudged &&
        examinedCount >= 3 &&
        !foundRef.current.has(active.nudge.evidenceId) &&
        object.evidenceId !== active.nudge.evidenceId;
      patch((current) => ({
        ...current,
        examined: current.examined.includes(objectId) ? current.examined : [...current.examined, objectId],
        nudged: current.nudged || shouldNudge,
      }));
      if (shouldNudge) pushToast(active.nudge.text, 'paper');
      discover(object.evidenceId);
    },
    [discover, patch, pushToast, slice.examined, slice.nudged],
  );

  const ask = useCallback(
    (suspectId, questionId) => {
      const person = fileRef.current?.getSuspect(suspectId);
      const question = person?.questions.find((item) => item.id === questionId);
      if (!question) return;
      if ((slice.asked[suspectId] ?? []).includes(questionId)) return;
      patch((current) => {
        const prev = current.asked[suspectId] ?? [];
        if (prev.includes(questionId)) return current;
        return { ...current, asked: { ...current.asked, [suspectId]: [...prev, questionId] } };
      });
      if (question.reveals) discover(question.reveals);
      else playRef.current('paper');
    },
    [discover, patch, slice.asked],
  );

  const connect = useCallback(
    (a, b) => {
      const link = fileRef.current?.matchConnection(a, b);
      if (!link) {
        pushToast('Esas piezas no encajan entre sí.', 'error');
        return null;
      }
      if (linkRef.current.has(link.id)) {
        pushToast('Esa conexión ya está en el tablero.', 'paper');
        return link;
      }
      linkRef.current.add(link.id);
      patch((current) => ({ ...current, links: [...current.links, link.id] }));
      pushToast(`Conexión · ${link.title}`, 'connect');
      return link;
    },
    [patch, pushToast],
  );

  const setNotes = useCallback((notes) => {
    patch((current) => ({ ...current, notes }));
  }, [patch]);

  const requestHint = useCallback(() => {
    const hints = fileRef.current?.hints ?? [];
    if (hintRef.current >= hints.length) return null;
    const hint = hints[hintRef.current];
    hintRef.current += 1;
    patch((current) => ({ ...current, hintsUsed: hintRef.current }));
    return hint;
  }, [patch]);

  const accuse = useCallback((accusation) => {
    const active = fileRef.current;
    const result = evaluateAccusation(
      accusation,
      { discovered: slice.discovered, links: slice.links, hintsUsed: slice.hintsUsed },
      active.solution,
      active.evidenceCatalog.length,
    );
    patch((current) => ({ ...current, accusation, result }));
    setRaw((current) => ({ ...current, phase: 'ending' }));
    playRef.current(result.solved ? 'success' : 'fail');
    return result;
  }, [patch, slice.discovered, slice.links, slice.hintsUsed]);

  const retryAccusation = useCallback(() => {
    patch((current) => ({ ...current, tab: 'accuse', accusation: null, result: null }));
    setRaw((current) => ({ ...current, phase: 'game' }));
  }, [patch]);

  const resetCase = useCallback(() => {
    const fresh = blankSlice();
    syncRefs(fresh);
    setRaw((current) => ({
      ...current,
      phase: 'game',
      saves: { ...current.saves, [current.caseId]: fresh },
    }));
    setToasts([]);
  }, []);

  const resetAll = useCallback(() => {
    const fresh = initialState();
    syncRefs(blankSlice());
    clearState();
    setRaw(fresh);
    setToasts([]);
  }, []);

  const view = {
    ...raw,
    ...slice,
  };

  return {
    state: view,
    file,
    toasts,
    dismissToast,
    playRef,
    progress: investigationProgress(slice, file),
    canAccuse: file ? slice.examined.length >= file.sceneObjects.length : false,
    start,
    finishTransition,
    openCase,
    beginCase,
    backToArchive,
    setTab,
    toggleSound,
    examine,
    ask,
    connect,
    setNotes,
    requestHint,
    accuse,
    retryAccusation,
    resetCase,
    resetAll,
    pushToast,
  };
}

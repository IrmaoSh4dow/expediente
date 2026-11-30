export function formatWhen(timestamp) {
  try {
    return new Date(timestamp).toLocaleString('es', {
      day: 'numeric',
      month: 'long',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return 'Durante la investigación';
  }
}

export function hasContradiction(person, askedIds) {
  return person.questions.some(
    (question) =>
      question.contradicts &&
      askedIds.includes(question.id) &&
      askedIds.includes(question.contradicts),
  );
}

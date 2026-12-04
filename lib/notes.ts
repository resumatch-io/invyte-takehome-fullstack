export type Note = {
  id: string;
  candidateId: string;
  authorId: string;
  body: string;
  createdAt: string;
};

const notes: Note[] = [];

export function addNote(candidateId: string, authorId: string, body: string): Note {
  const note: Note = {
    id: `note_${notes.length + 1}`,
    candidateId,
    authorId,
    body,
    createdAt: new Date().toISOString(),
  };
  notes.push(note);
  return note;
}

export function notesFor(candidateId: string): Note[] {
  return notes.filter((note) => note.candidateId === candidateId);
}

export function deleteNote(id: string): boolean {
  const index = notes.findIndex((note) => note.id === id);
  if (index === -1) return false;
  notes.splice(index, 1);
  return true;
}

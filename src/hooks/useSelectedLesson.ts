import { useState } from 'react';
import type { Lesson } from '../types/lesson.types';

export function useSelectedLesson(lessons: Lesson[]) {
  const [selectedId, setSelectedId] = useState<string>(
    () => lessons[0]?.id ?? '',
  );

  const selectedLesson =
    lessons.find((lesson) => lesson.id === selectedId) ?? null;

  function selectLesson(id: string) {
    setSelectedId(id);
  }

  return { selectedLesson, selectLesson, selectedId };
}

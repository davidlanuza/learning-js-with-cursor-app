import { useState } from 'react';
import type { Lesson } from '../../types/lesson.types';
import { CodeChallengeEditor } from '../CodeChallengeEditor/CodeChallengeEditor';
import { LessonContent } from '../LessonContent/LessonContent';

const CHALLENGE_STARTER = `// Escribe tu código aquí
let miPrimeraVariable = `;

interface LessonViewerProps {
  lesson: Lesson | null;
  lessonIndex: number;
  totalLessons: number;
}

export function LessonViewer({
  lesson,
  lessonIndex,
  totalLessons,
}: LessonViewerProps) {
  const [, setChallengeCode] = useState(CHALLENGE_STARTER);

  if (!lesson) {
    return (
      <div className="flex flex-1 items-center justify-center p-8">
        <div className="max-w-sm text-center">
          <div
            aria-hidden="true"
            className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-canvas-muted text-2xl text-ink-muted"
          >
            {'</>'}
          </div>
          <p className="font-medium text-ink">Selecciona una lección</p>
          <p className="mt-1 text-sm text-ink-muted">
            Elige un tema del temario para comenzar a aprender.
          </p>
        </div>
      </div>
    );
  }

  return (
    <article
      id="contenido-leccion"
      className="flex-1 overflow-y-auto"
      aria-labelledby="lesson-title"
    >
      <div className="mx-auto max-w-3xl px-5 py-8 md:px-10 md:py-10">
        <header className="mb-8 border-b border-[#e7dfd3] pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
            Lección {lessonIndex + 1} de {totalLessons}
          </p>
          <h1
            id="lesson-title"
            className="mt-2 font-serif text-3xl font-semibold leading-tight tracking-tight text-ink md:text-4xl"
          >
            {lesson.title}
          </h1>
          {lesson.isCompleted && (
            <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-success-soft px-3 py-1 text-sm font-medium text-success">
              <span aria-hidden="true">✓</span>
              Lección completada
            </p>
          )}
        </header>

        <LessonContent content={lesson.content} />

        <section
          className="mt-10 border-t border-[#e7dfd3] pt-8"
          aria-labelledby="challenge-title"
        >
          <h2
            id="challenge-title"
            className="font-serif text-2xl font-semibold text-ink"
          >
            Tu turno
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Escribe tu código en el editor y experimenta con lo aprendido.
          </p>
          <div className="mt-4 overflow-hidden rounded-lg border border-[#e7dfd3]">
            <CodeChallengeEditor
              key={lesson.id}
              defaultValue={CHALLENGE_STARTER}
              onChange={setChallengeCode}
            />
          </div>
        </section>
      </div>
    </article>
  );
}

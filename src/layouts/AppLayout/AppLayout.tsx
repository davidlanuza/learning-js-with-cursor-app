import { Sidebar } from '../../components/Sidebar/Sidebar';
import { LessonViewer } from '../../components/LessonViewer/LessonViewer';
import { lessonsMock } from '../../data/lessonsMock';
import { useSelectedLesson } from '../../hooks/useSelectedLesson';

export function AppLayout() {
  const { selectedLesson, selectLesson, selectedId } =
    useSelectedLesson(lessonsMock);

  const lessonIndex = lessonsMock.findIndex(
    (lesson) => lesson.id === selectedId,
  );

  return (
    <>
      <a href="#contenido-leccion" className="skip-link">
        Saltar al contenido
      </a>

      <div className="flex min-h-svh flex-col bg-canvas md:flex-row">
        <Sidebar
          lessons={lessonsMock}
          selectedId={selectedId}
          onSelect={selectLesson}
        />
        <main className="flex min-h-0 min-w-0 flex-1 flex-col">
          <LessonViewer
            lesson={selectedLesson}
            lessonIndex={lessonIndex >= 0 ? lessonIndex : 0}
            totalLessons={lessonsMock.length}
          />
        </main>
      </div>
    </>
  );
}

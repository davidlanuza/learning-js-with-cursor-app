import type { Lesson } from '../../types/lesson.types';
import { SidebarItem } from './SidebarItem';

interface SidebarProps {
  lessons: Lesson[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function Sidebar({ lessons, selectedId, onSelect }: SidebarProps) {
  const completedCount = lessons.filter((lesson) => lesson.isCompleted).length;
  const progressPercent = Math.round((completedCount / lessons.length) * 100);

  return (
    <aside
      aria-label="Temario del curso"
      className="flex w-full shrink-0 flex-col border-sidebar-border bg-sidebar md:h-svh md:w-72 md:border-r"
    >
      <header className="border-b border-sidebar-border px-5 py-6">
        <div className="flex items-start gap-3">
          <div
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-lg font-bold text-amber-400"
          >
            {'{ }'}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-400/90">
              Escuela
            </p>
            <h1 className="mt-0.5 text-lg font-semibold leading-tight text-white">
              JavaScript desde cero
            </h1>
          </div>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between text-xs text-sidebar-text">
            <span>Tu progreso</span>
            <span className="font-medium text-white">
              {completedCount}/{lessons.length}
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${progressPercent}% del curso completado`}
            className="h-1.5 overflow-hidden rounded-full bg-white/10"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-300 motion-reduce:transition-none"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </header>

      <nav aria-label="Lecciones" className="flex-1 overflow-y-auto p-3 md:p-4">
        <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-sidebar-text/80">
          Lecciones
        </p>
        <ul className="space-y-1.5">
          {lessons.map((lesson, index) => (
            <li key={lesson.id}>
              <SidebarItem
                title={lesson.title}
                index={index}
                isActive={lesson.id === selectedId}
                isCompleted={lesson.isCompleted}
                onClick={() => onSelect(lesson.id)}
              />
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

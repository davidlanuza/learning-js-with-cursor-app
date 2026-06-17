function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-3.5 w-3.5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function CircleIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-3.5 w-3.5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <circle cx="12" cy="12" r="8" />
    </svg>
  );
}

interface SidebarItemProps {
  title: string;
  index: number;
  isActive: boolean;
  isCompleted: boolean;
  onClick: () => void;
}

export function SidebarItem({
  title,
  index,
  isActive,
  isCompleted,
  onClick,
}: SidebarItemProps) {
  const statusLabel = isCompleted ? 'Completada' : 'Pendiente';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={isActive ? 'page' : undefined}
      aria-label={`Lección ${index + 1}: ${title}. ${statusLabel}`}
      className={`group flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-all duration-200 motion-reduce:transition-none ${
        isActive
          ? 'bg-amber-500/15 text-amber-50 shadow-[inset_0_0_0_1px_rgb(245_158_11/0.35)]'
          : 'text-sidebar-text hover:bg-white/5 hover:text-white'
      }`}
    >
      <span
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
          isCompleted
            ? isActive
              ? 'bg-emerald-500 text-white'
              : 'bg-emerald-500/15 text-emerald-400'
            : isActive
              ? 'bg-amber-500/25 text-amber-300'
              : 'bg-white/10 text-sidebar-text group-hover:text-white'
        }`}
      >
        {isCompleted ? <CheckIcon /> : <CircleIcon />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium">{title}</span>
        <span
          className={`mt-0.5 block text-xs ${
            isActive ? 'text-amber-200/70' : 'text-sidebar-text/70'
          }`}
        >
          {statusLabel}
        </span>
      </span>
    </button>
  );
}

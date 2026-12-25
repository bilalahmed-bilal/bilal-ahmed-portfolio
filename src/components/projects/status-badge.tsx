import type { ProjectStatus } from "@/data/projects";

const dot: Record<ProjectStatus, string> = {
  Live: "bg-[var(--success)]",
  "In Progress": "bg-[var(--accent)]",
  Paused: "bg-[var(--warning)]",
  Prototype: "bg-[var(--muted-foreground)]",
  Foundation: "bg-[var(--muted-foreground)]",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm font-medium text-[var(--muted-strong)]">
      <span className={`size-2 rounded-full ${dot[status]}`} aria-hidden="true" />
      {status}
    </span>
  );
}

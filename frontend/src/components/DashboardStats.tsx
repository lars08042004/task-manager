import { useMemo } from "react";
import type { Task } from "../types/task";
import { computeTaskStats } from "../utils/taskStats";

interface DashboardStatsProps {
  tasks: Task[];
  loading: boolean;
}

const STAT_CARDS = [
  {
    key: "total",
    label: "Total Tasks",
    className: "stat-card-total",
  },
  {
    key: "todo",
    label: "Todo Tasks",
    className: "stat-card-todo",
  },
  {
    key: "inProgress",
    label: "In Progress Tasks",
    className: "stat-card-in-progress",
  },
  {
    key: "completed",
    label: "Completed Tasks",
    className: "stat-card-completed",
  },
] as const;

export function DashboardStats({ tasks, loading }: DashboardStatsProps) {
  const stats = useMemo(() => computeTaskStats(tasks), [tasks]);

  return (
    <section className="dashboard-stats" aria-label="Task statistics">
      {STAT_CARDS.map((card) => (
        <article key={card.key} className={`stat-card ${card.className}`}>
          <p className="stat-label">{card.label}</p>
          <p className="stat-value">
            {loading ? "—" : stats[card.key]}
          </p>
        </article>
      ))}
    </section>
  );
}

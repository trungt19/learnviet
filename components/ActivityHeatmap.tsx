"use client";

import { StreakDay } from "@/types";

export function ActivityHeatmap({ streakHistory, weeks = 12 }: { streakHistory: StreakDay[]; weeks?: number }) {
  const today = new Date();
  const days = weeks * 7;

  const xpMap = new Map<string, number>();
  for (const day of streakHistory) {
    xpMap.set(day.date, day.xpEarned);
  }

  const cells: { date: string; xp: number; dayOfWeek: number }[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];
    cells.push({
      date: dateStr,
      xp: xpMap.get(dateStr) || 0,
      dayOfWeek: d.getDay(),
    });
  }

  const columns: typeof cells[] = [];
  let col: typeof cells = [];
  for (const cell of cells) {
    col.push(cell);
    if (cell.dayOfWeek === 6) {
      columns.push(col);
      col = [];
    }
  }
  if (col.length > 0) columns.push(col);

  function getColor(xp: number): string {
    if (xp === 0) return "bg-gold-100";
    if (xp < 30) return "bg-jade-200";
    if (xp < 60) return "bg-jade-400";
    if (xp < 100) return "bg-jade-500";
    return "bg-jade-600";
  }

  const dayLabels = ["", "M", "", "W", "", "F", ""];

  return (
    <div className="overflow-x-auto">
      <div className="flex gap-[2px] min-w-fit">
        <div className="flex flex-col gap-[2px] mr-1">
          {dayLabels.map((label, i) => (
            <div key={i} className="w-3 h-3 text-[8px] text-gray-400 flex items-center">
              {label}
            </div>
          ))}
        </div>

        {columns.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-[2px]">
            {wi === 0 &&
              Array.from({ length: 7 - week.length }).map((_, i) => (
                <div key={`pad-${i}`} className="w-3 h-3" />
              ))}
            {week.map((cell) => (
              <div
                key={cell.date}
                className={`w-3 h-3 rounded-[2px] ${getColor(cell.xp)}`}
                title={`${cell.date}: ${cell.xp} XP`}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-1 mt-2 text-[10px] text-gray-400">
        <span>Less</span>
        <div className="w-3 h-3 rounded-[2px] bg-gold-100" />
        <div className="w-3 h-3 rounded-[2px] bg-jade-200" />
        <div className="w-3 h-3 rounded-[2px] bg-jade-400" />
        <div className="w-3 h-3 rounded-[2px] bg-jade-500" />
        <div className="w-3 h-3 rounded-[2px] bg-jade-600" />
        <span>More</span>
      </div>
    </div>
  );
}

// Writes Todoist stats between the TODO-IST markers in README.md.
// Same lines as abhisheknaiidu/todoist-readme, on Todoist API v1 (Sync v9 answers 410 Gone).
const STATS_URL = "https://api.todoist.com/api/v1/tasks/completed/stats";
const README = process.env.README_PATH ?? "README.md";
const START = "<!-- TODO-IST:START -->";
const END = "<!-- TODO-IST:END -->";

type Day = { total_completed: number };
type Stats = {
  karma: number;
  completed_count: number;
  days_items: Day[]; // chronological: today is last
  week_items?: Day[]; // Pro and Business plans only
  goals: { max_daily_streak: { count: number } };
};

export function statLines(s: Stats): string[] {
  const fmt = (n: number) => n.toLocaleString("en-US");
  const week = s.week_items?.at(-1);
  return [
    `🏆 **${fmt(s.karma)}** Karma Points`,
    `🌸 Completed **${fmt(s.days_items.at(-1)?.total_completed ?? 0)}** tasks today`,
    ...(week ? [`🗓 Completed **${fmt(week.total_completed)}** tasks this week`] : []),
    `✅ Completed **${fmt(s.completed_count)}** tasks so far`,
    `⏳ Longest streak is **${fmt(s.goals.max_daily_streak.count)}** days`,
  ];
}

export function replaceBlock(readme: string, lines: string[]): string {
  const start = readme.indexOf(START);
  const end = readme.indexOf(END);
  if (start < 0 || end < start) throw new Error("TODO-IST markers not found in README");
  const block = `${START}\n${lines.join("  \n")}\n${END}`;
  return readme.slice(0, start) + block + readme.slice(end + END.length);
}

async function fetchStats(token: string): Promise<Stats> {
  const res = await fetch(STATS_URL, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error(`Todoist answered HTTP ${res.status}`);
  const s = (await res.json()) as Stats;
  const ok = [s.karma, s.completed_count, s.goals?.max_daily_streak?.count].every(Number.isFinite);
  if (!ok || !Array.isArray(s.days_items)) throw new Error("Unexpected Todoist response shape");
  return s;
}

if (import.meta.main) {
  const token = process.env.TODOIST_API_KEY;
  if (!token) throw new Error("TODOIST_API_KEY is not set");
  const readme = await Bun.file(README).text();
  const next = replaceBlock(readme, statLines(await fetchStats(token)));
  if (next !== readme) await Bun.write(README, next);
}

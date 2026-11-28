import { Flame, Award, BookOpen } from "lucide-react";

const badges = ["First Check-in", "3-Day Streak", "First Post"];

export default function Profile() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-8">
      <div className="flex items-center gap-4 rounded-2xl bg-white p-6 shadow-sm">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-600 text-2xl font-bold text-white">
          Y
        </div>
        <div>
          <h1 className="text-2xl font-bold">@you</h1>
          <p className="text-gray-600">Curious learner. Loves finance and AI.</p>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <Flame className="text-orange-500" />
          <p className="mt-2 text-2xl font-bold">0 days</p>
          <p className="text-sm text-gray-500">Learning streak</p>
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <BookOpen className="text-indigo-600" />
          <p className="mt-2 text-2xl font-bold">0</p>
          <p className="text-sm text-gray-500">Challenges done</p>
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <Award className="text-emerald-600" />
          <p className="mt-2 text-2xl font-bold">{badges.length}</p>
          <p className="text-sm text-gray-500">Achievements</p>
        </div>
      </div>

      <h2 className="mt-8 text-xl font-semibold">Achievements</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {badges.map((b) => (
          <span key={b} className="rounded-full bg-white px-4 py-2 text-sm shadow-sm">
            🏅 {b}
          </span>
        ))}
      </div>
    </main>
  );
}
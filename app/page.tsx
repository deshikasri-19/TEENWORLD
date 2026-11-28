"use client";
import { useEffect, useState } from "react";
import { Flame, Target, TrendingUp } from "lucide-react";

const topics = ["How the stock market works", "AI in medicine", "Why we procrastinate", "Startup basics"];

const posts = [
  { user: "aarav", category: "Finance", title: "What is compound interest?" },
  { user: "meera", category: "Science", title: "How do vaccines train the body?" },
  { user: "kabir", category: "Technology", title: "What is a neural network?" },
];

export default function Home() {
  const [s, setS] = useState({ streak: 0, doneToday: false });

  useEffect(() => {
    fetch("/api/streak").then((r) => r.json()).then(setS);
  }, []);

  async function complete() {
    setS(await (await fetch("/api/streak", { method: "POST" })).json());
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-8">
      <h1 className="text-3xl font-bold">Welcome back 👋</h1>
      <p className="mt-1 text-gray-600">Learn something new today.</p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <Flame className="text-orange-500" />
          <p className="mt-3 text-4xl font-bold">{s.streak} days</p>
          <p className="text-gray-600">Your learning streak</p>
        </div>
        <div className="rounded-2xl bg-indigo-600 p-6 text-white shadow-sm">
          <Target />
          <p className="mt-3 text-sm opacity-80">Daily challenge</p>
          <p className="text-lg font-semibold">Read one article and explain it in 2 sentences.</p>
          <button
            onClick={complete}
            disabled={s.doneToday}
            className="mt-4 rounded-xl bg-white px-4 py-2 text-sm font-medium text-indigo-600 disabled:opacity-60"
          >
            {s.doneToday ? "Done today ✓" : "Mark as done"}
          </button>
        </div>
      </div>

      <h2 className="mt-8 flex items-center gap-2 text-xl font-semibold">
        <TrendingUp size={20} /> Trending topics
      </h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {topics.map((t) => (
          <span key={t} className="rounded-full bg-white px-4 py-2 text-sm shadow-sm">
            {t}
          </span>
        ))}
      </div>

      <h2 className="mt-8 text-xl font-semibold">Latest from the community</h2>
      <div className="mt-3 grid gap-3">
        {posts.map((p) => (
          <div key={p.title} className="rounded-2xl bg-white p-5 shadow-sm">
            <span className="text-xs font-semibold text-indigo-600">{p.category}</span>
            <p className="font-medium">{p.title}</p>
            <p className="text-sm text-gray-500">by @{p.user}</p>
          </div>
        ))}
      </div>
    </main>
  );
}

"use client";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

type Post = { id: number; user: string; category: string; text: string; likes: number };
const cats = ["Finance", "Technology", "Psychology", "Science", "Medicine", "Current Affairs", "Life Skills", "Entrepreneurship"];

export default function Community() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState("");
  const [category, setCategory] = useState("Science");
  const [error, setError] = useState("");
  const [liked, setLiked] = useState<number[]>([]);

  useEffect(() => {
    setLiked(JSON.parse(localStorage.getItem("liked") || "[]"));
  }, []);

  async function load() {
    const res = await fetch("/api/posts");
    setPosts(await res.json());
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  async function submit() {
    setError("");
    const res = await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, category }),
    });
    if (!res.ok) { setError((await res.json()).error); return; }
    setText("");
    load();
  }

  async function like(id: number) {
    const isLiked = liked.includes(id);
    await fetch(`/api/posts/${id}/like`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ unlike: isLiked }),
    });
    const next = isLiked ? liked.filter((x) => x !== id) : [...liked, id];
    setLiked(next);
    localStorage.setItem("liked", JSON.stringify(next));
    load();
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-8">
      <h1 className="text-3xl font-bold">Community</h1>
      <p className="mt-1 text-gray-600">Share what you learned. Be kind and respectful.</p>

      <div className="mt-6 rounded-2xl bg-white p-5 shadow-sm">
        <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Share something you learned or ask a question..." className="w-full rounded-xl border border-gray-200 p-3 text-sm" rows={3} />
        <div className="mt-3 flex items-center justify-between">
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-lg border border-gray-200 p-2 text-sm">
            {cats.map((c) => <option key={c}>{c}</option>)}
          </select>
          <button onClick={submit} className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-700">Post</button>
        </div>
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      </div>

      <div className="mt-6 grid gap-3">
        {loading && <p className="text-gray-500">Loading posts...</p>}
        {!loading && posts.length === 0 && <p className="text-gray-500">No posts yet. Be the first!</p>}
        {posts.map((p) => (
          <div key={p.id} className="rounded-2xl bg-white p-5 shadow-sm">
            <span className="text-xs font-semibold text-indigo-600">{p.category}</span>
            <p className="mt-1">{p.text}</p>
            <div className="mt-3 flex items-center justify-between text-sm text-gray-500">
              <span>by @{p.user}</span>
              <button onClick={() => like(p.id)} className="flex items-center gap-1 hover:text-rose-500">
                <Heart size={16} className={liked.includes(p.id) ? "fill-rose-500 text-rose-500" : ""} /> {p.likes}
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
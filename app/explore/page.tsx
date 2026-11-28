

export const instant = false;

import Link from "next/link";
import { categories } from "@/data/content";

export default function Explore() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-8">
      <h1 className="text-3xl font-bold">Explore & Learn</h1>
      <p className="mt-1 text-gray-600">Pick a topic and learn something new.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/explore/${c.slug}`}
            className="rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className={`inline-flex rounded-xl p-3 ${c.color}`}>
              <c.icon size={24} />
            </div>
            <p className="mt-4 text-lg font-semibold">{c.name}</p>
            <p className="text-sm text-gray-500">{c.desc}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
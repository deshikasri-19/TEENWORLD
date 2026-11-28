import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, articles } from "@/data/content";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}
export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();
  const list = articles.filter((a) => a.category === slug);

  return (
    <main className="mx-auto max-w-3xl px-6 py-8">
      <Link href="/explore" className="text-sm text-indigo-600">← Back to Explore</Link>
      <h1 className="mt-3 text-3xl font-bold">{category.name}</h1>

      <div className="mt-6 grid gap-5">
        {list.map((a) => (
          <article key={a.title} className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">{a.title}</h2>
            <p className="mt-1 text-gray-600">{a.intro}</p>
            <p className="mt-4">{a.explanation}</p>
            <p className="mt-3 rounded-xl bg-gray-50 p-3 text-sm">
              <b>Example:</b> {a.example}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {a.keywords.map((k) => (
                <span key={k} className="rounded-full bg-indigo-50 px-3 py-1 text-xs text-indigo-700">{k}</span>
              ))}
            </div>
            <p className="mt-3 text-sm text-gray-500">💡 {a.fact}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
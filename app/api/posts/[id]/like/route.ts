import { NextResponse } from "next/server";
import { posts } from "@/data/store";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const post = posts.find((p) => p.id === Number(id));
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  post.likes = Math.max(0, post.likes + (body.unlike ? -1 : 1));
  return NextResponse.json(post);
}
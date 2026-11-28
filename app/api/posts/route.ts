import { NextResponse } from "next/server";
import { posts } from "@/data/store";

export async function GET() {
  return NextResponse.json([...posts].reverse());
}

export async function POST(req: Request) {
  const body = await req.json();
  const text = String(body.text || "").trim();
  if (!text || text.length > 500) {
    return NextResponse.json({ error: "Write 1 to 500 characters." }, { status: 400 });
  }
  const post = { id: Date.now(), user: "you", category: String(body.category || "Science"), text, likes: 0 };
  posts.push(post);
  return NextResponse.json(post, { status: 201 });
}
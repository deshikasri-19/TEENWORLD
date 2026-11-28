import { NextResponse } from "next/server";
import { progress } from "@/data/store";

function today() {
  return new Date().toISOString().slice(0, 10);
}

export async function GET() {
  return NextResponse.json({ ...progress, doneToday: progress.lastDate === today() });
}

export async function POST() {
  const t = today();
  if (progress.lastDate === t) {
    return NextResponse.json({ ...progress, doneToday: true });
  }
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  progress.streak = progress.lastDate === yesterday ? progress.streak + 1 : 1;
  progress.lastDate = t;
  progress.completed += 1;
  return NextResponse.json({ ...progress, doneToday: true });
}
export type Post = { id: number; user: string; category: string; text: string; likes: number };
export type Progress = { streak: number; lastDate: string; completed: number };

const g = globalThis as unknown as { posts?: Post[]; progress?: Progress };
if (!g.posts) {
  g.posts = [
    { id: 1, user: "aarav", category: "Finance", text: "Learned today: compound interest grows faster the earlier you start.", likes: 3 },
    { id: 2, user: "meera", category: "Science", text: "Question: why do vaccines need booster doses?", likes: 1 },
  ];
}
if (!g.progress) g.progress = { streak: 0, lastDate: "", completed: 0 };

export const posts = g.posts;
export const progress = g.progress;
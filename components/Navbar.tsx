import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore" },
  { href: "/community", label: "Community" },
  { href: "/profile", label: "Profile" },
];

export default function Navbar() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold text-indigo-600">
          TeenWorld
        </Link>
        <div className="flex gap-5 text-sm font-medium text-gray-600">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-indigo-600">
              {l.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
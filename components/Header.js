import { Bars3Icon } from "@heroicons/react/24/outline";
import Link from "next/link";

export default function Header({ onMenuClick }) {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-surface border-b border-default flex items-center justify-between px-6 z-50">
      <button onClick={onMenuClick} className="md:hidden mr-3">
        <Bars3Icon className="h-6 w-6" />
      </button>
      <h1 className="font-semibold hidden md:block">EMS Dashboard</h1>

      <div className="flex items-center gap-4">
        <Link href="/login" className="text-sm font-medium hover:text-primary">
          Login
        </Link>
      </div>
    </header>
  );
}

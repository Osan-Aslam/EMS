import Link from "next/link";
import { useRouter } from "next/router";
import { XMarkIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
        />
      )}

      <aside
        className={clsx(
          "fixed z-50 top-16 left-0 h-[calc(100vh-4rem)] w-60 bg-surface border-r border-default",
          "transform transition-transform duration-300",
          isOpen ? "translate-x-0" : "-translate-x-full",
          "md:translate-x-0",
        )}
      >
        <div className="flex items-center justify-between px-4 py-4 md:hidden">
          <span className="font-semibold">Menu</span>
          <button onClick={onClose}>
            <XMarkIcon className="h-5 w-5" />
          </button>
        </div>

        <nav className="px-4 py-6 space-y-4">
          <NavItem href="/dashboard" label="Dashboard" onClick={onClose} />
          <NavItem href="/employee" label="Employees" onClick={onClose} />
          <NavItem href="/leave" label="Leave" onClick={onClose} />
          <NavItem href="/calendar" label="Calendar" onClick={onClose} />
          <NavItem href="/department" label="Department" onClick={onClose} />
        </nav>
      </aside>
    </>
  );
}

const NavItem = ({ href, label, onClick }) => {
  const router = useRouter();

  const isActive =
    router.pathname === href || router.pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      onClick={onClick}
      className={clsx(
        "block rounded-md px-3 py-2 text-md transition-all",
        isActive
          ? "bg-primary text-white font-medium"
          : "text-default hover:bg-surface-muted",
      )}
    >
      {label}
    </Link>
  );
};

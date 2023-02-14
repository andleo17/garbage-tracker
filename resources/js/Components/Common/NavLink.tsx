import { Link } from "@inertiajs/react";
import type { PropsWithChildren } from "react";

interface NavLinkProps {
  href: string;
}

export default function NavLink({
  href,
  children,
}: PropsWithChildren<NavLinkProps>) {
  return (
    <Link
      href={href}
      className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800"
    >
      {children}
    </Link>
  );
}

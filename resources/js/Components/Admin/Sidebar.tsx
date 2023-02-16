import { Link } from "@inertiajs/react";
import { PropsWithChildren } from "react";

interface ItemProps {
  path: string;
  label: string;
}

function Item({ path, label, children }: PropsWithChildren<ItemProps>) {
  return (
    <li>
      <Link
        href={path}
        className="flex items-center p-2 text-base font-normal text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
      >
        {children}
        <span className="ml-3">{label}</span>
      </Link>
    </li>
  );
}

function Sidebar({ children }: PropsWithChildren) {
  return (
    <aside
      id="logo-sidebar"
      className="fixed top-0 sm:top-[60px] left-0 bottom-0 z-40 w-64 transition-transform -translate-x-full bg-white border-r border-gray-200 sm:translate-x-0 dark:bg-gray-800 dark:border-gray-700"
      aria-label="Sidebar"
    >
      <div className="h-full p-3 pb-4 overflow-y-auto bg-white dark:bg-gray-800">
        <ul className="space-y-2">{children}</ul>
      </div>
    </aside>
  );
}

Sidebar.Item = Item;

export default Sidebar;

import Sidebar from "@/Components/Admin/Sidebar";
import Navbar from "@/Components/App/Navbar";
import AdminIcon from "@/Icons/AdminIcon";
import DriverIcon from "@/Icons/DriverIcon";
import ToggleSidebarIcon from "@/Icons/ToggleSidebarIcon";
import { Method } from "@inertiajs/core";
import { Link } from "@inertiajs/react";
import { Avatar, DarkThemeToggle, Dropdown, Flowbite } from "flowbite-react";
import { PropsWithChildren } from "react";
import NavLink from "@/Components/Common/NavLink";

function AdminLayout({ children, auth }: PropsWithChildren<any>) {
  return (
    <Flowbite>
      <div className="bg-zinc-100 text-gray-900 dark:bg-[#020617] dark:text-white h-full flex flex-col">
        <Navbar
          appName="JLO Limpio"
          sideBarButton={
            <button
              type="button"
              data-drawer-target="logo-sidebar"
              data-drawer-toggle="logo-sidebar"
              aria-controls="logo-sidebar"
              className="inline-flex items-center p-2 text-sm text-gray-500 rounded-lg sm:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
            >
              <span className="sr-only">Open sidebar</span>
              <ToggleSidebarIcon />
            </button>
          }
        >
          <DarkThemeToggle />
          {auth.user ? (
            <Dropdown
              arrowIcon={false}
              inline={true}
              label={<Avatar alt="User menu" />}
            >
              <Dropdown.Header>
                <span className="block text-sm">
                  {auth.user.name} {auth.user.lastname}
                </span>
                <span className="block trucate text-sm font-medium">
                  {auth.user.email}
                </span>
              </Dropdown.Header>
              <Dropdown.Item icon={DriverIcon}>
                <Link href="/driver" className="ml-2">
                  Conductor
                </Link>
              </Dropdown.Item>
              <Dropdown.Item icon={AdminIcon}>
                <Link href="/admin" className="ml-2">
                  Admin
                </Link>
              </Dropdown.Item>
              <Dropdown.Divider />
              <Dropdown.Item>
                <Link href={route("logout")} method={Method.POST} as="button">
                  Cerrar sesión
                </Link>
              </Dropdown.Item>
            </Dropdown>
          ) : (
            <NavLink href={route("login")}>Iniciar sesión</NavLink>
          )}
        </Navbar>
        <Sidebar>
          <Sidebar.Item path={route("admin.zones.index")} label="Zonas" />
          <Sidebar.Item path={route("admin.trucks.index")} label="Camiones" />
          <Sidebar.Item path={route("admin.reports.index")} label="Reportes" />
          <Sidebar.Item path={route("admin.users.index")} label="Usuarios" />
        </Sidebar>
        <main className="p-4 ml-0 sm:ml-64 overflow-y-auto">{children}</main>
      </div>
    </Flowbite>
  );
}

export default AdminLayout;

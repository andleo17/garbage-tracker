import Navbar from "@/Components/App/Navbar";
import AdminIcon from "@/Icons/AdminIcon";
import DriverIcon from "@/Icons/DriverIcon";
import { Link } from "@inertiajs/react";
import {
  Avatar,
  Button,
  DarkThemeToggle,
  Dropdown,
  Flowbite,
} from "flowbite-react";
import { PropsWithChildren } from "react";

function AppLayout({ children, auth }: PropsWithChildren<any>) {
  return (
    <Flowbite>
      <div className="bg-zinc-100 text-gray-900 dark:bg-[#020617] dark:text-white h-full flex flex-col">
        <Navbar appName="JLO Limpio">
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
              {auth.user.role === "Driver" && (
                <>
                  <Dropdown.Item icon={DriverIcon}>
                    <Link
                      href={route("driver.location")}
                      className="ml-2 w-full"
                    >
                      Conductor
                    </Link>
                  </Dropdown.Item>
                  <Dropdown.Divider />
                </>
              )}
              {auth.user.role === "Admin" && (
                <>
                  <Dropdown.Item icon={AdminIcon} className="p-0">
                    <Link
                      href={route("admin.dashboard")}
                      className="ml-2 w-full"
                    >
                      Admin
                    </Link>
                  </Dropdown.Item>
                  <Dropdown.Divider />
                </>
              )}
              <Dropdown.Item>
                <Link
                  href={route("logout")}
                  method={"post"}
                  as="button"
                  className="w-full text-start"
                >
                  Cerrar sesión
                </Link>
              </Dropdown.Item>
            </Dropdown>
          ) : (
            <Button href={route("login")}>Iniciar sesión</Button>
          )}
        </Navbar>
        {children}
      </div>
    </Flowbite>
  );
}

export default AppLayout;

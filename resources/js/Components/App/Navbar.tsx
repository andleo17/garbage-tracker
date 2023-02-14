import { Navbar as FBNavbar } from "flowbite-react";
import { PropsWithChildren } from "react";

interface NavbarProps {
  appName: string;
  sideBarButton?: JSX.Element;
}

function Navbar({
  appName,
  children,
  sideBarButton,
}: PropsWithChildren<NavbarProps>) {
  return (
    <FBNavbar fluid={true} className="fixed z-50 w-full top-0">
      <div className="flex items-center gap-3">
        {sideBarButton}
        <FBNavbar.Brand href="/">
          <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">
            {appName}
          </span>
        </FBNavbar.Brand>
      </div>
      <div className="flex md:order-2 gap-2">{children}</div>
    </FBNavbar>
  );
}

export default Navbar;

import { Navbar as FBNavbar } from "flowbite-react";
import { PropsWithChildren } from "react";

interface NavbarProps {
  appName: string;
}

function Navbar({ appName, children }: PropsWithChildren<NavbarProps>) {
  return (
    <FBNavbar fluid={true} rounded={true}>
      <FBNavbar.Brand href="/">
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">
          {appName}
        </span>
      </FBNavbar.Brand>
      <div className="flex md:order-2 gap-2">{children}</div>
    </FBNavbar>
  );
}

export default Navbar;

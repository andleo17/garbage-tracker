import useLocation from "@/Hooks/UseLocation";
import { Button } from "flowbite-react";
import { PropsWithChildren, isValidElement } from "react";

const errorMessages: Record<number, string> = {
  1: "Ubicación denegada",
  2: "Ubicación no disponible",
  3: "Tiempo de ubicación agotado",
};

function LocationService({ children }: PropsWithChildren) {
  const { locationError } = useLocation();

  if (locationError) {
    return (
      <Button color="failure" disabled>
        {errorMessages[locationError.code]}
      </Button>
    );
  }

  if (isValidElement(children)) return children;

  return null;
}

export default LocationService;

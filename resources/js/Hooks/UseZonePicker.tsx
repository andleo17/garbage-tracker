import { createContext, PropsWithChildren, useEffect, useState } from "react";

interface ZonePickerProviderProps {
  zones: any[];
}

interface ZonePickerContextType {
  currentZone: any;
  setZone: (id: string) => void;
}

export const ZonePickerContext = createContext<ZonePickerContextType>(null);

export function ZonePickerProvider({
  children,
  zones,
}: PropsWithChildren<ZonePickerProviderProps>) {
  const [currentZone, setCurrentZone] = useState(zones[0]);

  function setZone(id: string) {
    const zone = zones.find((z) => z.id === Number(id));
    setCurrentZone(zone);
  }

  return (
    <ZonePickerContext.Provider value={{ currentZone, setZone }}>
      {children}
    </ZonePickerContext.Provider>
  );
}

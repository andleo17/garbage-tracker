import { ZonePickerContext } from "@/Hooks/UseZonePicker";
import { useContext } from "react";
import Area from "../Maps/Area";

function ZoneArea({ map }: any) {
  const { currentZone } = useContext(ZonePickerContext);

  return (
    <Area
      paths={currentZone.area[0].map(({ coordinates }: any) => ({
        lat: coordinates[0],
        lng: coordinates[1],
      }))}
      map={map}
    />
  );
}

export default ZoneArea;

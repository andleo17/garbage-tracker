import { ZonePickerContext } from "@/Hooks/UseZonePicker";
import { useContext } from "react";
import Area from "../Maps/Area";

function ZoneArea({ map }: any) {
  const { currentZone } = useContext(ZonePickerContext);

  return <Area paths={currentZone.area} map={map} />;
}

export default ZoneArea;

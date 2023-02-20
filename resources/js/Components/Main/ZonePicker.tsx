import { ZonePickerContext } from "@/Hooks/UseZonePicker";
import { ChangeEventHandler, useContext } from "react";
import Select from "../Common/Forms/Select";

interface ZonePickerProps {
  zones: any[];
}

export default function ZonePicker({ zones }: ZonePickerProps) {
  const { setZone } = useContext(ZonePickerContext);

  const handleChange: ChangeEventHandler<HTMLSelectElement> = (e) => {
    setZone(e.target.value);
  };

  return (
    <Select onChange={handleChange}>
      {zones.map((z) => (
        <Select.Item key={z.id} value={z.id}>
          {z.name}
        </Select.Item>
      ))}
    </Select>
  );
}

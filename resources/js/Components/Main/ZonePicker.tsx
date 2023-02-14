import { ZonePickerContext } from "@/Hooks/UseZonePicker";
import { Select } from "flowbite-react";
import { ChangeEventHandler, useContext } from "react";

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
        <option key={z.id} value={z.id}>
          {z.name}
        </option>
      ))}
    </Select>
  );
}

import Map, { MapWrapper } from "@/Components/Maps/Map";
import { useForm } from "@inertiajs/react";
import { Button, Label, TextInput, ToggleSwitch } from "flowbite-react";
import { FormEventHandler } from "react";

interface ZoneFormProps {
  zone?: any;
}

function ZoneForm({ zone }: ZoneFormProps) {
  const { data, setData, post, processing, errors, reset } = useForm({
    name: zone.name,
    area: zone.area,
    state: zone.state,
  });

  const handleSubmit: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    post(route("admin.zones.store"), {
      onSuccess() {
        reset();
      },
    });
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div>
        <div className="mb-2 block">
          <Label htmlFor="name" value="Nombre" />
        </div>
        <TextInput
          id="name"
          type="text"
          placeholder="Zona norte"
          required={true}
          value={data.name}
          onChange={(e) => setData("name", e.target.value)}
        />
      </div>
      <div>
        <div className="mb-2 block">
          <Label value="Área" />
        </div>
        <MapWrapper>
          <Map
            zoom={15}
            center={{ lat: -6.760066320973773, lng: -79.83479314628848 }}
            streetViewControl={false}
            mapTypeControl={false}
            sizeClass="h-96"
          ></Map>
        </MapWrapper>
      </div>
      <ToggleSwitch
        checked={data.state}
        label="Activo"
        onChange={(e) => setData("state", e)}
      />
      <Button type="submit">Guardar</Button>
    </form>
  );
}

export default ZoneForm;

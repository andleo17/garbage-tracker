import DrawManager, { OverlayType } from "@/Components/Maps/DrawManager";
import Map, { MapWrapper } from "@/Components/Maps/Map";
import { router, useForm } from "@inertiajs/react";
import { Button, Label, TextInput, ToggleSwitch } from "flowbite-react";
import { FormEventHandler } from "react";

interface ZoneFormProps {
  zone?: any;
}

function ZoneForm({ zone }: ZoneFormProps) {
  const { data, setData, post, processing, errors } = useForm({
    name: zone?.name,
    area: zone?.area,
    state: zone?.state || true,
  });

  const handleSubmit: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    console.log(data);
    post(route("admin.zones.store"), {
      onSuccess() {
        router.visit(route("admin.zones.index"));
      },
    });
  };

  const handlePolygonComplete = (e: any) => {
    if (e.type === "polygon") {
      const polygon = e.overlay;

      setData(
        "area",
        polygon
          .getPath()
          .getArray()
          .map((p: any) => ({ lat: p.lat(), lng: p.lng() }))
      );
    }
  };

  return (
    <>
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
            <span className="text-sm block dark:text-gray-300 text-gray-600">
              Marca en el mapa los puntos que generan el área
            </span>
          </div>
          <MapWrapper libraries={["drawing"]}>
            <Map
              zoom={15}
              center={{ lat: -6.760066320973773, lng: -79.83479314628848 }}
              streetViewControl={false}
              mapTypeControl={false}
              className="h-[500px]"
            >
              <DrawManager
                drawingMode={OverlayType.POLYGON}
                drawingControl={false}
                eventHandler={handlePolygonComplete}
              />
            </Map>
          </MapWrapper>
        </div>
        <ToggleSwitch
          checked={data.state}
          label="Activo"
          onChange={(e) => setData("state", e)}
        />
        <Button type="submit" disabled={processing}>
          Guardar
        </Button>
      </form>
    </>
  );
}

export default ZoneForm;

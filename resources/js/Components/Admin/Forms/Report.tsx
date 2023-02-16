import Map, { MapWrapper } from "@/Components/Maps/Map";
import Marker from "@/Components/Maps/Marker";
import { useForm } from "@inertiajs/react";
import { Button, Label, Select, TextInput, ToggleSwitch } from "flowbite-react";
import { FormEventHandler } from "react";

interface ReportFormProps {
  report: any;
}

function ReportForm({ report }: ReportFormProps) {
  console.log(report);
  const { data, setData, processing, errors, put } = useForm({
    state: report.state || "Pending",
  });

  const handleSubmit: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    put(route("admin.reports.update", { id: report.id }));
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div>
        <div className="mb-2 block">
          <Label value="Ciudadano" />
        </div>
        <TextInput type="text" value={report.user.fullname} disabled />
      </div>
      <div>
        <div className="mb-2 block">
          <Label value="Ubicación" />
        </div>
        <MapWrapper>
          <Map
            zoom={15}
            center={{ lat: report.location.lat, lng: report.location.lng }}
            mapTypeControl={false}
            className="h-[500px]"
          >
            <Marker position={report.location} />
          </Map>
        </MapWrapper>
      </div>
      {/* <div>
        <div className="mb-2 block">
          <Label htmlFor="zone_id" value="Zona" />
        </div>
        <Select
          id="zone_id"
          value={data.zone_id}
          onChange={(e) => setData("zone_id", e.target.value)}
          required
        >
          <option value="-1" disabled>
            Selecciona una zona
          </option>
          {zones.map((z) => (
            <option value={z.id} key={z.id}>
              {z.name}
            </option>
          ))}
        </Select>
      </div> */}
      {/* <div>
        <div className="mb-2 block">
          <Label htmlFor="user_id" value="Chofer" />
        </div>
        <Select
          id="user_id"
          value={data.user_id}
          onChange={(e) => setData("user_id", e.target.value)}
          required
        >
          <option value="-1" disabled>
            Selecciona un usuario
          </option>
          {drivers.map((d) => (
            <option value={d.id} key={d.id}>
              {d.lastname}, {d.name}
            </option>
          ))}
        </Select>
      </div> */}

      <ToggleSwitch
        checked={data.state}
        label="Activo"
        onChange={(e) => setData("state", e)}
      />
      <Button type="submit" disabled={processing}>
        Guardar
      </Button>
    </form>
  );
}

export default ReportForm;

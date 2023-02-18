import Area from "@/Components/Maps/Area";
import DrawManager, { OverlayType } from "@/Components/Maps/DrawManager";
import Map, { MapWrapper } from "@/Components/Maps/Map";
import Polyline from "@/Components/Maps/Polyline";
import { useForm } from "@inertiajs/react";
import { Button, Label, Select, TextInput, ToggleSwitch } from "flowbite-react";
import { FormEventHandler, useEffect, useState } from "react";

interface TruckProps {
  truck?: any;
  zones: any[];
  drivers: any[];
}

async function runSnapToRoad(polyline: google.maps.Polyline) {
  const path = polyline.getPath();
  const pathValues = [];

  for (let i = 0; i < path.getLength(); i++) {
    pathValues.push(path.getAt(i).toUrlValue());
  }

  const { data } = await axios.get(
    "https://roads.googleapis.com/v1/snapToRoads",
    {
      params: {
        interpolate: true,
        key: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
        path: pathValues.join("|"),
      },
    }
  );

  return data.snappedPoints.map((p: any) =>
    new google.maps.LatLng(p.location.latitude, p.location.longitude).toJSON()
  );
}

function TruckForm({ truck, zones, drivers }: TruckProps) {
  const { data, setData, post, processing, errors, put, transform } = useForm({
    licensePlate: truck?.licensePlate || "",
    route: truck?.route || [],
    state: truck?.state || true,
    zone_id: truck?.zone_id || -1,
    user_id: truck?.user_id || -1,
  });
  console.log(data);

  const handleSubmit: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    transform((d) => ({
      ...d,
      zone_id: d.zone_id !== -1 ? d.zone_id : null,
      user_id: d.user_id !== -1 ? d.user_id : null,
    }));
    if (truck) {
      put(route("admin.trucks.update", { id: truck.id }));
    } else {
      post(route("admin.trucks.store"));
    }
  };

  function setPolylineData(polyline: google.maps.Polyline) {
    const polylinePoints = polyline
      .getPath()
      .getArray()
      .map((p) => ({ lat: p.lat(), lng: p.lng() }));

    setData("route", polylinePoints);
  }

  async function handlePolygonComplete(e: any) {
    if (e.type === "polyline") {
      let path = [];
      try {
        path = await runSnapToRoad(e.overlay);
      } catch (error) {
        path = e.overlay
          .getPath()
          .getArray()
          .map((p: any) => ({ lat: p.lat(), lng: p.lng() }));
      }
      setData("route", path);
      e.overlay.setMap(null);
    }
  }

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div>
        <div className="mb-2 block">
          <Label htmlFor="licensePlate" value="Placa de camión" />
        </div>
        <TextInput
          id="licensePlate"
          type="text"
          placeholder="ABC-123"
          value={data.licensePlate}
          onChange={(e) => setData("licensePlate", Number(e.target.value))}
          required
        />
      </div>
      <div>
        <div className="mb-2 block">
          <Label htmlFor="zone_id" value="Zona" />
        </div>
        <Select
          id="zone_id"
          value={data.zone_id}
          onChange={(e) => setData("zone_id", Number(e.target.value))}
          required
        >
          <option value="-1">Selecciona una zona</option>
          {zones.map((z) => (
            <option value={z.id} key={z.id}>
              {z.name}
            </option>
          ))}
        </Select>
      </div>
      <div>
        <div className="mb-2 block">
          <Label htmlFor="user_id" value="Chofer" />
        </div>
        <Select
          id="user_id"
          value={data.user_id}
          onChange={(e) => setData("user_id", Number(e.target.value))}
          required
        >
          <option value="-1">Selecciona un usuario</option>
          {drivers.map((d) => (
            <option value={d.id} key={d.id}>
              {d.lastname}, {d.name}
            </option>
          ))}
        </Select>
      </div>
      <div>
        <div className="mb-2 block">
          <Label value="Ruta" />
          <span className="text-sm block dark:text-gray-300 text-gray-600">
            Marca en el mapa la ruta que seguirá el camión.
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
              drawingControl={true}
              eventHandler={handlePolygonComplete}
              drawingControlOptions={{ drawingModes: [OverlayType.POLYLINE] }}
            />
            <Polyline
              path={data.route}
              strokeColor={"#add8ff"}
              strokeWeight={6}
              strokeOpacity={1}
              editable
              onChange={setPolylineData}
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
  );
}

export default TruckForm;

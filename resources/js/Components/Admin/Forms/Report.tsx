import Map, { MapWrapper } from "@/Components/Maps/Map";
import Marker from "@/Components/Maps/Marker";
import { useForm } from "@inertiajs/react";
import { Button, Label, Modal, Select, TextInput } from "flowbite-react";
import { FormEventHandler, useRef, useState } from "react";

interface ReportFormProps {
  report: any;
}

const ReportState: Record<string, string> = {
  Pending: "gray",
  Accepted: "success",
  Rejected: "failure",
};

function ReportForm({ report }: ReportFormProps) {
  const { data, setData, processing, errors, put } = useForm({
    state: report.state || "Pending",
  });
  const [modalOpen, setModalOpen] = useState(false);
  const imageRef = useRef<HTMLImageElement>();

  const handleSubmit: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    put(route("admin.reports.update", { id: report.id }));
  };

  return (
    <>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <div>
          <div className="mb-2 block">
            <Label value="Ciudadano" htmlFor="citizen" />
          </div>
          <TextInput
            id="citizen"
            type="text"
            value={report.user.fullname}
            readOnly
          />
        </div>
        <div>
          <div className="mb-2 block">
            <Label
              value="Descripción"
              htmlFor="description"
              color={report.is_important ? "failure" : "gray"}
            />
          </div>
          <textarea
            id="description"
            className="block w-full border-2 bg-gray-50 border-red-300 text-gray-900 focus:border-red-500 focus:ring-red-500 dark:border-red-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-red-500 dark:focus:ring-red-500 rounded-lg p-2.5 text-sm"
            value={report.description}
            readOnly
          />
        </div>
        <div>
          <div className="mb-2 block">
            <Label htmlFor="state" value="Estado" />
          </div>
          <Select
            id="state"
            value={data.state}
            onChange={(e) => setData("state", e.target.value)}
            color={ReportState[data.state]}
            required
          >
            <option value="Pending">Pendiente</option>
            <option value="Accepted">Atendido</option>
            <option value="Rejected">Rechazado</option>
          </Select>
        </div>
        {report.image_paths && (
          <div>
            <div className="mb-2 block">
              <Label htmlFor="images" value="Fotos de prueba" />
            </div>
            <div className="flex gap-2 flex-col sm:flex-row">
              {report.image_paths.map((i: string) => (
                <img
                  src={"/" + i}
                  alt={i}
                  key={i}
                  data-modal-target="image-modal"
                  data-modal-show="image-modal"
                  className="w-full sm:w-80 object-cover cursor-pointer"
                  onClick={() => {
                    imageRef.current.src = "/" + i;
                  }}
                />
              ))}
            </div>
          </div>
        )}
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
              streetViewControl={true}
            >
              <Marker position={report.location} />
            </Map>
          </MapWrapper>
        </div>
        <Button type="submit" disabled={processing}>
          Guardar
        </Button>
      </form>
      <Modal show={modalOpen} size="7xl" id="image-modal">
        <Modal.Body>
          <img ref={imageRef} alt="Zoomed image" className="w-full h-full" />
        </Modal.Body>
      </Modal>
    </>
  );
}

export default ReportForm;


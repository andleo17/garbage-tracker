import useLocation from "@/Hooks/UseLocation";
import { useForm } from "@inertiajs/react";
import {
  Button,
  FileInput,
  Label,
  Modal,
  Textarea,
  ToggleSwitch,
} from "flowbite-react";
import { FormEventHandler, useEffect, useState } from "react";

interface ReportFormProps {
  auth: any;
}

function ReportForm({ auth }: ReportFormProps) {
  const [isOpen, setOpen] = useState(false);
  const { data, setData, post, processing, errors, reset } = useForm({
    description: "",
    photos: null,
    isImportant: false,
    location: null,
  });
  const { location, locationError } = useLocation();

  const handleSubmit: FormEventHandler<HTMLFormElement> = (e) => {
    console.log(data);
    e.preventDefault();
    post(route("reports.store"), {
      onSuccess() {
        reset();
      },
    });
  };

  useEffect(() => {
    if (location)
      setData(
        "location",
        JSON.stringify({ lat: location.latitude, lng: location.longitude })
      );
  }, [location]);

  return (
    <>
      <Button
        color="failure"
        onClick={() => setOpen(true)}
        disabled={!!locationError || !location}
      >
        Reportar incidente
      </Button>
      <Modal show={isOpen} popup={true} onClose={() => setOpen(false)}>
        <Modal.Header />
        <Modal.Body>
          {auth.user ? (
            <form onSubmit={handleSubmit}>
              <div className="space-y-6 px-6 pb-4 sm:pb-6 lg:px-8 xl:pb-8">
                <h3 className="text-xl font-medium text-gray-900 dark:text-white">
                  Realiza un reporte
                </h3>
                <div>
                  <div className="mb-2 block">
                    <Label
                      htmlFor="description"
                      value="Descripción"
                      color={errors.description && "failure"}
                    />
                  </div>
                  <Textarea
                    id="description"
                    placeholder="Describe el caso que quieres reportar."
                    required={true}
                    rows={5}
                    value={data.description}
                    onChange={(e) => setData("description", e.target.value)}
                    color={errors.description && "failure"}
                    helperText={
                      errors.description && <span>{errors.description}</span>
                    }
                  />
                </div>
                <div>
                  <div className="mb-2 block">
                    <Label
                      htmlFor="photos"
                      value="Fotos"
                      color={errors.photos && "failure"}
                    />
                  </div>
                  <FileInput
                    id="photos"
                    multiple
                    accept="image/*"
                    onChange={(e) => setData("photos", e.target.files)}
                    color={errors.photos && "failure"}
                    helperText={errors.photos && <span>{errors.photos}</span>}
                  />
                </div>
                <div className="w-full flex justify-between items-center">
                  <Button color="success" type="submit" disabled={processing}>
                    Enviar reporte
                  </Button>
                  <div>
                    <ToggleSwitch
                      checked={data.isImportant}
                      label="Marcar como urgente"
                      onChange={(e) => setData("isImportant", e)}
                    />
                  </div>
                </div>
              </div>
            </form>
          ) : (
            <p className="text-xl font-medium text-gray-900 dark:text-white text-center">
              Debes iniciar sesión para realizar reportes.
            </p>
          )}
        </Modal.Body>
      </Modal>
    </>
  );
}

export default ReportForm;

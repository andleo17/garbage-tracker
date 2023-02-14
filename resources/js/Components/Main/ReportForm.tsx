import { useForm } from "@inertiajs/react";
import {
  Button,
  Checkbox,
  FileInput,
  Label,
  Modal,
  Textarea,
  TextInput,
  ToggleSwitch,
} from "flowbite-react";
import { FormEventHandler, useState } from "react";

function ReportForm() {
  const [isOpen, setOpen] = useState(false);
  const { data, setData, post, processing, errors, reset } = useForm({
    description: "",
    photos: null,
    isImportant: false,
  });

  const handleSubmit: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    post(route("reports.store"), {
      onSuccess() {
        reset();
      },
    });
  };

  return (
    <>
      <Button color="failure" onClick={() => setOpen(true)}>
        Reportar incidente
      </Button>
      <Modal show={isOpen} popup={true} onClose={() => setOpen(false)}>
        <Modal.Header />
        <Modal.Body>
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
        </Modal.Body>
      </Modal>
    </>
  );
}

export default ReportForm;

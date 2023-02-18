import Modal from "@/Components/Modal";
import SearchIcon from "@/Icons/SearchIcon";
import AppLayout from "@/Layouts/AppLayout";
import { Head, useForm } from "@inertiajs/react";
import { Button, Label, TextInput } from "flowbite-react";
import { FormEventHandler, useEffect, useState } from "react";

function ChangeTruck({ auth, trucks }: any) {
  const [isOpen, setOpen] = useState(false);
  const [searchFilter, setSearchFilter] = useState("");
  const [filteredTrucks, setFilteredTrucks] = useState(trucks);
  const { data, setData, put } = useForm({
    truckId: -1,
    licensePlate: "",
  });

  useEffect(() => {
    setFilteredTrucks(
      trucks.filter((t: any) =>
        t.licensePlate.toLowerCase().includes(searchFilter.toLowerCase())
      )
    );
  }, [searchFilter]);

  const handleSubmit: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    put(route("driver.truck.update", data.truckId));
  };

  return (
    <AppLayout auth={auth}>
      <Head title="Cambiar camión" />
      <main className="container mx-auto p-4 sm:px-0">
        <div>
          <Label id="search-filter" className="sr-only" value="Buscar camión" />
          <TextInput
            icon={SearchIcon}
            type="search"
            id="search-filter"
            placeholder="Buscar camión por placa"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
          />
        </div>
        <ul className="w-full text-gray-900 dark:text-white mt-4">
          {filteredTrucks.map((t: any) => (
            <li
              key={t.id}
              className="px-4 py-2 border rounded-lg my-2 bg-white dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-800 dark:border-gray-600 border-gray-200 cursor-pointer"
              data-modal-target="popup-modal"
              data-modal-show="popup-modal"
              onClick={() => {
                setOpen(true);
                setData({ truckId: t.id, licensePlate: t.licensePlate });
              }}
            >
              <span>{t.licensePlate}</span>
              <p className="font-semibold">
                Zona: {t.zone?.name || "Sin asignar"}
              </p>
            </li>
          ))}
        </ul>
      </main>
      <Modal show={isOpen} onClose={() => setOpen(false)} maxWidth="md">
        <div className="text-center py-4 px-3">
          <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
            ¿Estás seguro de cambiar a este camión?
          </h3>
          <p className="text-black dark:text-white font-bold mb-6">
            {data.licensePlate}
          </p>
          <div className="flex justify-center gap-4">
            <form onSubmit={handleSubmit}>
              <Button
                color="success"
                type="submit"
                data-modal-hide="popup-modal"
              >
                Sí, seguro
              </Button>
            </form>
            <Button color="gray" data-modal-hide="popup-modal">
              No, cancelar
            </Button>
          </div>
        </div>
      </Modal>
    </AppLayout>
  );
}

export default ChangeTruck;

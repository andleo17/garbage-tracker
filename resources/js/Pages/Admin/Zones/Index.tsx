import AdminLayout from "@/Layouts/AdminLayout";
import { Head, Link } from "@inertiajs/react";
import { Table } from "flowbite-react";

function Index(props: any) {
  return (
    <AdminLayout auth={props.auth}>
      <Head title="Lista de zonas" />
      <h1 className="font-bold text-2xl mb-5">Listado de zonas</h1>
      <Table hoverable>
        <Table.Head>
          <Table.HeadCell>ID</Table.HeadCell>
          <Table.HeadCell>Nombre</Table.HeadCell>
          <Table.HeadCell>
            <span className="sr-only">Editar</span>
          </Table.HeadCell>
        </Table.Head>
        <Table.Body className="divide-y">
          {props.zones.map((z: any) => (
            <Table.Row className="bg-white dark:border-gray-700 dark:bg-gray-800">
              <Table.Cell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                {z.id}
              </Table.Cell>
              <Table.Cell>{z.name}</Table.Cell>
              <Table.Cell>
                <Link
                  href={route("admin.zones.edit", z.id)}
                  className="font-medium text-blue-600 hover:underline dark:text-blue-500"
                >
                  Editar
                </Link>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </AdminLayout>
  );
}

export default Index;

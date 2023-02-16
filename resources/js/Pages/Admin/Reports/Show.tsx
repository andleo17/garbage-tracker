import ReportForm from "@/Components/Admin/Forms/Report";
import AdminLayout from "@/Layouts/AdminLayout";
import { Head } from "@inertiajs/react";

function Show(props: any) {
  return (
    <AdminLayout auth={props.auth}>
      <Head title="Visualización de reporte" />
      <ReportForm report={props.report} />
    </AdminLayout>
  );
}

export default Show;

import { redirect } from "next/navigation";

// Opening /admin goes straight to the dashboard.
export default function AdminIndex() {
  redirect("/admin/dashboard");
}

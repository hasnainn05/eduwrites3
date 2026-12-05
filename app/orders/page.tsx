import { redirect } from "next/navigation";

// Orders now live on the profile page (in progress with timers, completed
// with downloadable files). Keep this URL working for old links.
export default function Orders() {
  redirect("/profile");
}

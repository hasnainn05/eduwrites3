import { notFound } from "next/navigation";

// Any address that isn't a page shows the translated "page not found".
export default function CatchAll() {
  notFound();
}

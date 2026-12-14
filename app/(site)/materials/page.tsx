import { redirect } from "next/navigation";

// The materials story lives on the home page (the "What it is made from" section); this route points there.
export default function MaterialsPage() {
  redirect("/#materials");
}

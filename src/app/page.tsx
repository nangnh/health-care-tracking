import { redirect } from "next/navigation";

export default function Home() {
  // Always redirect to patients list
  redirect("/top");
}

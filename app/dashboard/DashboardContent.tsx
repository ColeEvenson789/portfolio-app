import { createClient } from "../lib/supabase/server";
import { redirect } from "next/navigation";
import { connection } from "next/server";

import LogoutButton from "../components/LogoutButton";

export default async function DashboardContent() {
  await connection();

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if(!user) {
    redirect("/");
  }

  return (
    <main className="min-h-screen flex flex-col">
      <h1>Signed In! Dashboard isn&apos;t ready yet!</h1>
      <LogoutButton className="mt-auto mb-6" />    </main>
  );
}

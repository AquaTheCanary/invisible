import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getFirebaseAdminAuth } from "@/lib/firebase-admin";

export const runtime = "nodejs";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const session = cookieStore.get("__invisible_session")?.value;
  if (!session) redirect("/login");
  try {
    await getFirebaseAdminAuth().verifySessionCookie(session, true);
  } catch {
    redirect("/login");
  }
  return children;
}

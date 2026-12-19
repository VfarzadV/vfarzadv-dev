import { requireAdminUser } from "@/lib/auth-guard";
import { logoutAdmin } from "@/actions/auth";
import AdminShell from "@/components/admin/AdminShell";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAdminUser();

  return (
    <AdminShell email={user.email} logoutAction={logoutAdmin}>
      {children}
    </AdminShell>
  );
}
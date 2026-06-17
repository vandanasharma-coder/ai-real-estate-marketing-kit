import { auth } from "@/lib/auth/auth";

export default async function DashboardPage() {
  const session = await auth();
  const user = session?.user;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back{user?.name ? `, ${user.name}` : ""}.
        </p>
      </div>

      <div className="rounded-lg border bg-card p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Your account</h2>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex gap-2">
            <dt className="font-medium text-muted-foreground">Email:</dt>
            <dd>{user?.email}</dd>
          </div>
          {user?.name && (
            <div className="flex gap-2">
              <dt className="font-medium text-muted-foreground">Name:</dt>
              <dd>{user.name}</dd>
            </div>
          )}
        </dl>
      </div>
    </div>
  );
}

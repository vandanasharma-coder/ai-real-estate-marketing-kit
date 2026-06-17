import { UserNav } from "@/components/layout/user-nav";

export function DashboardHeader() {
  return (
    <header className="flex h-14 items-center justify-between border-b px-6">
      <h2 className="text-sm font-medium text-muted-foreground">Dashboard</h2>
      <UserNav />
    </header>
  );
}

import { Sidebar } from "@/components/Sidebar";

// Shared shell for every page after the landing screen (pages 2–4 of the design)
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="min-w-0 flex-1 px-5 py-8 sm:px-10 sm:py-10">{children}</main>
    </div>
  );
}

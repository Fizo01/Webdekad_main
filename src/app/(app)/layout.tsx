import BottomNav from "@/components/bottom-nav";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-svh w-full flex-col items-center">
      <main className="w-full max-w-lg flex-1 overflow-y-auto bg-background pb-20">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}

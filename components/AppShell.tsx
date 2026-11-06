import AppSidebar from "./AppSidebar";

export default function AppShell({ children, title }: { children: React.ReactNode; title?: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <div className="flex-1 min-w-0">
        {title && (
          <div className="sticky top-0 z-30 bg-cream/90 backdrop-blur border-b border-line h-[74px] flex items-center px-5 lg:px-8">
            <h1 className="font-display font-bold text-[19px]">{title}</h1>
          </div>
        )}
        <main className="max-w-[1180px] mx-auto px-5 lg:px-8 py-7">{children}</main>
      </div>
    </div>
  );
}

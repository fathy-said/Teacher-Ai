import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { BackgroundDecorations } from "@/components/layout/background-decorations";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore =await cookies();
  if(!cookieStore.get("auth_token")){
    redirect("/login");
  }
  return (
    <div className="flex h-screen w-full bg-light-bg dark:bg-dark-bg transition-colors duration-500 overflow-hidden font-readex-pro">
      <Sidebar />
      <div className="flex flex-col flex-1 relative h-screen overflow-hidden">
        <BackgroundDecorations />
        <Header />
        <main className="flex-1 overflow-y-auto relative z-10 p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

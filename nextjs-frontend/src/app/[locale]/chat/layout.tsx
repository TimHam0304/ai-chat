import { SidebarProvider } from "@components/ui/sidebar";
import { AppSidebar } from "@components/chat/ChatSidebar";

export default function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex h-dvh w-full relative">{children}</main>
    </SidebarProvider>
  );
}

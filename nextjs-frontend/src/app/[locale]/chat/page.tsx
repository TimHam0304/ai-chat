import { redirect } from "next/navigation";
import { createClient } from "@utils/supabase/server";
import { Chat } from "@components/chat/Chat";
import { Metadata } from "next";
import { type ChatMessage } from "@hooks/useChat";
import { SidebarTrigger } from "@components/ui/sidebar";

export const metadata: Metadata = {
  title: "Chat Tutor",
};

export default async function ChatPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const conversation_id = typeof params.c === "string" ? params.c : undefined;
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data?.user) {
    redirect("/");
  }

  const { data: userData, error: userError } = await supabase
    .from("profiles")
    .select(`username`)
    .eq("id", data.user.id)
    .single()
    .overrideTypes<{ username: string }>();

  let messages;

  if (conversation_id) {
    const { data: data2, error: error2 } = await supabase
      .from("messages")
      .select(
        "id, conversation_id, sender_id, content, think_duration, created_at"
      )
      .eq("conversation_id", conversation_id)
      .overrideTypes<Array<ChatMessage>>();

    messages = data2 ?? undefined;
  }

  return (
    <div className="flex flex-col w-full items-center relative">
      <header className="absolute z-10 top-0 flex w-full shrink-0 h-16 bg-background items-center">
        <SidebarTrigger className="mx-1" />
        <span className="text-2xl font-bold text-primary">Deepseek-r1:7b</span>
      </header>
      <Chat
        conversation_id={conversation_id}
        messages={messages}
        user={data.user}
        username={userData?.username}
      />
    </div>
  );
}

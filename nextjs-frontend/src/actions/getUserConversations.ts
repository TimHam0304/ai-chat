import { createClient } from "@utils/supabase/server";
import { redirect } from "@/i18n/navigation";
import { getLocale } from "next-intl/server";

export interface Conversation {
  id: string;
  chat_name: string;
  user_id: string;
}

/**
 *
 * @returns all conversations of the logged in user
 */
export async function getUserConversations(): Promise<Conversation[]> {
  const supabase = await createClient();
  const locale = await getLocale();
  const { data, error } = await supabase.auth.getUser();

  if (error || !data?.user) {
    redirect({ href: "/", locale: `${locale}` });
    return [];
  }

  const { data: convData, error: convError } = await supabase
    .from("conversations")
    .select("id, chat_name, user_id")
    .eq("user_id", data.user.id)
    .overrideTypes<Array<Conversation>>();

  return convData ? convData : [];
}

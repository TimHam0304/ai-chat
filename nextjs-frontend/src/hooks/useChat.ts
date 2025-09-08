"use client";
import { createClient } from "@utils/supabase/client";
import { useCallback, useState } from "react";
import { type User } from "@supabase/supabase-js";
import { useRouter, useSearchParams } from "next/navigation";

export interface ChatMessage {
  id: number;
  conversation_id: string;
  sender_id?: string;
  content: string;
  think_duration?: number;
  created_at: string;
}

export interface Conversations {
  id: string;
  chat_name: string;
  user_id: string;
}

/**
 *
 * a hook to control the chat state
 *
 * this hook checks for exsting conversation or creates one and than inserts the message to the db and or local state accordingly
 *
 * @param user supabase user object
 * @returns messages state object, send function for db and lmm (in one), pending state
 */
export function useChat({ user }: { user: User }) {
  const supabase = createClient();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isPending, setIsPending] = useState<boolean>(false);

  const redirectToDefault = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("c");
    router.push(`?${params.toString()}`, { scroll: false });
  };

  const getOrCreateConversationId = async (
    initialConversationId: string | null,
    firstMessage: string
  ): Promise<string | null> => {
    if (initialConversationId) return initialConversationId;

    const { data, error } = await supabase
      .from("conversations")
      .insert({
        chat_name: firstMessage.slice(0, 30),
        user_id: user.id,
      })
      .select("id")
      .single()
      .overrideTypes<{ id: string }>();

    if (error || !data) {
      return null;
    }

    const params = new URLSearchParams(searchParams.toString());
    params.set("c", data.id);
    router.push(`?${params.toString()}`, { scroll: false });

    return data.id;
  };

  const addMessageToState = (message: ChatMessage) => {
    setMessages((current) => [...current, message]);
  };

  const getResponseFromLLM = async (
    conversationId: string,
    content: string
  ): Promise<{
    success: boolean;
    answer?: { text?: string; think_duration: number };
  }> => {
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession();

    const bearerToken = session?.access_token;
    if (!bearerToken) return { success: false };

    const payload = {
      conversation_id: conversationId,
      sender_id: user.id,
      content: content,
    };

    const response = await fetch("http://localhost:8000/bento/v1/post", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        authorization: `Bearer ${bearerToken}`,
      },
      body: JSON.stringify(payload),
    });
    if (!response.ok || error) {
      return { success: false };
    } else {
      const data = await response.json();
      const responseText = data.llmResponse.message.content;
      const duration = data.llmResponse.total_duration;
      return {
        success: true,
        answer: { text: responseText, think_duration: duration },
      };
    }
  };

  const sendMessage = useCallback(
    async (content: string) => {
      setIsPending(true);
      const oldConversationId = searchParams.get("c");
      const conversationId = await getOrCreateConversationId(
        oldConversationId,
        content
      );

      if (!conversationId) {
        alert("Failed to create or retrieve conversation.");
        redirectToDefault();
        return;
      }

      // Optimistic UI update for user message if the conversation already exsisted
      if (conversationId === oldConversationId) {
        const optimisticMessage: ChatMessage = {
          id: Date.now(),
          conversation_id: conversationId,
          sender_id: user.id,
          content,
          created_at: new Date().toISOString(),
        };

        addMessageToState(optimisticMessage);
      }

      const { success, answer } = await getResponseFromLLM(
        conversationId,
        content
      );

      if (!success) {
        // Rollback local state if failure
        setMessages((current) => current.slice(0, -1));
        redirectToDefault();
      } else {
        //add llm answer to local state
        const llmAnswer: ChatMessage = {
          id: Date.now(),
          conversation_id: conversationId,
          content: answer?.text ? answer.text : "",
          think_duration: answer?.think_duration,
          created_at: new Date().toISOString(),
        };

        addMessageToState(llmAnswer);
      }
      setIsPending(false);
    },
    [searchParams, user]
  );

  return { messages, sendMessage, isPending };
}

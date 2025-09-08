"use client";
import { ChatInput } from "./ChatInput";
import { ChatFooter } from "./ChatFooter";
import { type ChatMessage } from "@/hooks/useChat";
import { ChatMessageItem } from "./ChatMessage";
import { useState, useMemo, useEffect, useCallback } from "react";
import { useChat } from "@hooks/useChat";
import { useChatScroll } from "@hooks/useChatScroll";
import { type User } from "@supabase/supabase-js";
import { getRandomAnswer } from "@/lib/utils";
import { LoaderCircle } from "lucide-react";
import { useTranslations } from "next-intl";

interface ChatProps {
  onMessage?: (messages: ChatMessage[]) => void;
  messages?: ChatMessage[];
  conversation_id?: string;
  user: User;
  username?: string;
}

const EMPTY_MESSAGES: ChatMessage[] = [];

/**
 * Main Chat component
 * @param messages initial messages from the current conversation
 * @param onMessage onMessage event handler
 * @param user supabase user object
 */
export function Chat({
  messages: initialMessages = EMPTY_MESSAGES,
  onMessage,
  user,
  username,
}: ChatProps) {
  const { messages, sendMessage, isPending } = useChat({ user });
  const { containerRef, scrollToBottom } = useChatScroll();
  const [newMessage, setNewMessage] = useState("");
  const [pendingMessage, setPendingMessage] = useState("");
  const t = useTranslations("Components.Chat");

  // Merge initial messages with messages from the useChat hook
  const allMessages = useMemo(() => {
    const mergedMessages = [...initialMessages, ...messages];
    const uniqueMessages = mergedMessages.filter(
      (message, index, self) =>
        index === self.findIndex((m) => m.id === message.id)
    );
    const sortedMessages = uniqueMessages.sort((a, b) =>
      a.created_at.localeCompare(b.created_at)
    );

    return sortedMessages;
  }, [initialMessages, messages]);

  // Scroll to bottom whenever messages change
  useEffect(() => {
    scrollToBottom();
  }, [allMessages, scrollToBottom]);

  useEffect(() => {
    if (onMessage) {
      onMessage(allMessages);
    }
  }, [allMessages, onMessage]);

  //display a random thinking response when user sends a new message
  useEffect(() => {
    if (isPending) {
      const random = getRandomAnswer();
      setPendingMessage(random);
    }
  }, [isPending]);

  const handleSendMessage = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      sendMessage(newMessage);
      setNewMessage("");
    },
    [newMessage, sendMessage]
  );

  return (
    <section className="flex flex-col items-center h-full w-full relative px-5 pt-16 max-w-3xl">
      <div
        ref={containerRef}
        className={
          allMessages.length !== 0
            ? `flex flex-col p-4 overflow-y-auto overflow-x-hidden gap-3 w-full flex-1`
            : `flex flex-1 justify-center items-center`
        }
      >
        {allMessages &&
          allMessages.map((message, index) => (
            <ChatMessageItem
              key={index}
              text={message.content}
              think_duration={message.think_duration}
              variant={message.sender_id ? "user" : "bot"}
            />
          ))}
        {!isPending && allMessages.length === 0 && (
          <div className="flex justify-center font-bold text-4xl">
            {t("hello")}, {username ? username : "username"}
          </div>
        )}
        {allMessages && isPending && (
          <p className="flex p-3 text-card-foreground italic items-center gap-4">
            <LoaderCircle className="size-8 animate-spin" />
            {pendingMessage.trim()}
          </p>
        )}
      </div>
      <ChatInput
        handleSubmit={handleSendMessage}
        newMessage={newMessage}
        setNewMessage={setNewMessage}
      />
      <ChatFooter />
    </section>
  );
}

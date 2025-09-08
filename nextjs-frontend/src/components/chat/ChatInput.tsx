import { Button } from "@components/ui/button";
import { SendHorizonal } from "lucide-react";
import TextareaAutosize from "react-textarea-autosize";
import { useRef } from "react";
import { useTranslations } from "next-intl";

/**
 * Input component for the Chat
 * @param handleSubmit submit event handler function
 * @param newMessage state object for the input message
 * @param setNewMessage setter for the sate object for the input message
 */
export function ChatInput({
  handleSubmit,
  newMessage,
  setNewMessage,
}: {
  handleSubmit: (e: React.FormEvent<Element>) => void;
  newMessage: string;
  setNewMessage: React.Dispatch<React.SetStateAction<string>>;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const t = useTranslations("Components.Chat");

  //allows the user to press shift+enter to make a line break without accidentally sending the message (just like in other ai chat apps)
  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter") {
      if (e.shiftKey) return;
      e.preventDefault();
      formRef.current?.requestSubmit();
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="z-10 flex flex-col bg-card items-end w-full p-4 rounded-3xl outline-2 outline-border gap-2 has-[:focus]:border-ring has-[:focus]:ring-ring/50 has-[:focus]:ring-[3px]"
    >
      <TextareaAutosize
        className="flex w-full peer mb-2 outline-1 resize-none outline-primary file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground border-input h-6 min-w-0 rounded-md bg-transparent text-lg transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-base"
        minRows={1}
        maxRows={10}
        placeholder={t("askAnything")}
        required
        name="chatInput"
        value={newMessage}
        onChange={(e) => setNewMessage(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <Button
        size={"icon"}
        type="submit"
        disabled={!newMessage.trim()}
        className="cursor-pointer size-9 rounded-full"
      >
        <SendHorizonal />
      </Button>
    </form>
  );
}

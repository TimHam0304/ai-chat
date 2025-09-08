import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import MarkdownRenderer from "./MarkdownRenderer";

const ChatMessageVariants = cva("p-3", {
  variants: {
    variant: {
      user: "bg-card text-card-foreground self-end  max-w-[80%] rounded-b-xl rounded-tl-xl",
      bot: "flex gap-4 self-start w-full flex-col sm:flex-row",
    },
  },
  defaultVariants: {
    variant: "user",
  },
});

export type ChatMessageItemProps = {
  text: string;
  think_duration?: number;
};

/**
 * Chat Message Component for the chat with different styling for user and llm
 * @param text the text the message component displays
 * @param think_duration the amount of time the llm took to think (not used for user messages)
 * @param variant unique styling bassed on variant
 * @returns
 */
export function ChatMessageItem({
  text,
  think_duration,
  variant,
}: ChatMessageItemProps & VariantProps<typeof ChatMessageVariants>) {
  return (
    <div className={cn(ChatMessageVariants({ variant }))}>
      {variant === "bot" && (
        <div className="flex size-8 shrink-0 rounded-full bg-primary text-primary-foreground font-exo2-serif font-bold text-2xl text-center items-center justify-center">
          L
        </div>
      )}
      {variant === "bot" ? (
        <div className="flex-1">
          {think_duration && (
            <span className="text-muted-foreground">
              Thought for: {(think_duration / 1000000000).toFixed(2)}s
            </span>
          )}
          <MarkdownRenderer content={text} />
        </div>
      ) : (
        <p className="whitespace-pre-wrap break-words">{text}</p>
      )}
    </div>
  );
}

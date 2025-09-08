import { useTranslations } from "next-intl";

export function ChatFooter() {
  const t = useTranslations("Components.Chat");
  return (
    <footer className="flex justify-center py-4 w-full font-light text-sm text-inherit dark:text-neutral-400 bg-background">
      <div className="flex justify-center">
        <span>{t("aiWarning")}</span>
      </div>
    </footer>
  );
}

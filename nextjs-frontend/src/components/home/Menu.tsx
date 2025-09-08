import { LightDarkToggle, LightDarkSelector } from "../misc/LightDarkToggle";
import { LanguageSelector } from "./LanguageSelector";

export async function Menu() {
  return (
    <div className="flex justify-center items-center absolute top-0 w-full z-50">
      <div className="flex w-full items-center justify-end px-10 h-16 gap-4">
        <LanguageSelector />
        <LightDarkSelector />
      </div>
    </div>
  );
}

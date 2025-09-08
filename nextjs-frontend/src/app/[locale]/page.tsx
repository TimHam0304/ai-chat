import { LoginSignupTab } from "@/components/home/loginSignup";
import { Menu } from "@/components/home/Menu";
import { useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations("Home");
  return (
    <>
      <main className="flex md:flex-row flex-col h-full min-h-screen bg-background">
        <section className="flex flex-col justify-between md:w-[60%] bg-primary pt-5 md:pt-10 pb-12 md:pb-24 pl-12 md:pl-24 font-bold">
          <div className={`font-exo2-serif tracking-tight text-6xl text-white`}>
            <span className="">AI</span>
            <span className="italic">Chat</span>
          </div>
          <div
            className={`flex flex-col font-exo2-serif tracking-normal text-4xl md:text-7xl text-white mt-20 md:mt-0`}
          >
            <span className="">Welcome to the</span>
            <span className="">Future</span>
          </div>
        </section>
        <section className="relative bg-background flex flex-col items-center py-20 flex-1 px-10">
          <Menu />
          <h1 className="text-primary font-extrabold text-3xl mb-8 md:mt-[max(48px,20dvh)]">
            {t("title")}
          </h1>
          <LoginSignupTab />
        </section>
      </main>
    </>
  );
}

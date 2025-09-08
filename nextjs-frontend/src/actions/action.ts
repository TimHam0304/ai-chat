"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "@/i18n/navigation";
import { getLocale } from "next-intl/server";

import { createClient } from "@utils/supabase/server";

export async function login(prevState: any, formData: FormData) {
  const supabase = await createClient();
  const locale = await getLocale();

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  console.log("error wrong data");

  if (error) {
    return { error: "Wrong login data" };
  }
  revalidatePath("/", "layout");
  redirect({ href: "/chat", locale: `${locale}` });
  return { error: null };
}

export async function signup(formData: FormData) {
  const supabase = await createClient();
  const locale = await getLocale();

  const data = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
    options: {
      data: {
        username: formData.get("username") as string,
      },
    },
  };

  const { error } = await supabase.auth.signUp(data);
  console.log(error);
  if (error) {
    redirect({ href: "/error", locale: `${locale}` });
  }

  revalidatePath("/", "layout");
  redirect({ href: "/chat", locale: `${locale}` });
}

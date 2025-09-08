"use client";
import * as React from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";

export function LanguageSelector() {
  const locale = useLocale();
  const router = useRouter();

  function handleValueChange(value: string) {
    router.push(`/${value}`);
  }

  return (
    <Select onValueChange={handleValueChange} defaultValue={`${locale}`}>
      <SelectTrigger className="w-[180px]">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Languages</SelectLabel>
          <SelectItem value="en">English</SelectItem>
          <SelectItem value="de">Deutsch | German</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

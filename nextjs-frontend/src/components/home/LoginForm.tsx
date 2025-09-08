"use client";

import { useActionState } from "react";
import { login } from "@actions/action";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const initialState = { error: "" };

export function LoginForm() {
  const [state, formAction] = useActionState(login, initialState);

  return (
    <form action={formAction} className="grid gap-6">
      <div className="grid gap-3">
        <Label htmlFor="email">Email</Label>
        <Input
          className={state.error ? "ring-1 ring-destructive" : ""}
          id="email"
          type="email"
          name="email"
          placeholder="m@example.com"
          required
        />
      </div>
      <div className="grid gap-3">
        <Label htmlFor="password">Password</Label>
        <Input
          className={state.error ? "ring-1 ring-destructive" : ""}
          id="password"
          name="password"
          type="password"
          required
        />
      </div>

      {state.error && (
        <div className="flex justify-center text-destructive text-sm">
          {state.error}
        </div>
      )}

      <Button type="submit" className="cursor-pointer">
        Login
      </Button>
    </form>
  );
}

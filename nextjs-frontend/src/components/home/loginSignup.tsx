import { Button } from "@components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@components/ui/card";
import { Input } from "@components/ui/input";
import { Label } from "@components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@components/ui/tabs";
import { signup } from "@/actions/action";
import { useTranslations } from "next-intl";
import { LoginForm } from "./LoginForm";

//TODO handle signup / login errors (e.g. wrong data, account already exists)
export function LoginSignupTab() {
  const t = useTranslations("LoginSignupTab");
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Tabs defaultValue="login">
        <TabsList>
          <TabsTrigger value="login">{t("loginButton")}</TabsTrigger>
          <TabsTrigger value="signup">{t("signupButton")}</TabsTrigger>
        </TabsList>
        <TabsContent value="login">
          <Card>
            <CardHeader>
              <CardTitle>Login</CardTitle>
              <CardDescription>{t("loginText")}</CardDescription>
            </CardHeader>
            <CardContent>
              <LoginForm />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="signup">
          <Card>
            <CardHeader>
              <CardTitle>{t("signupButton")}</CardTitle>
              <CardDescription>{t("registerText")}</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="grid gap-6">
                <div className="grid gap-3">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" required />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="username">{t("username")}</Label>
                  <Input id="username" name="username" type="text" required />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="password">{t("password")}</Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    required
                  />
                </div>

                <Button className="cursor-pointer" formAction={signup}>
                  {t("signupButton")}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import NextLink from "next/link";
import { useParams } from "next/navigation";

export default function LoginPage() {
  const { locale } = useParams();

  return (
    <Card className="border-0 shadow-xl shadow-slate-200/50">
      <CardHeader className="space-y-2 text-center pb-6">
        <CardTitle className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Welcome Back
        </CardTitle>
        <CardDescription>
          Sign in to control your finances
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="john@example.com" required />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <NextLink href={`/${locale}/auth/reset`} className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
              Forgot password?
            </NextLink>
          </div>
          <Input id="password" type="password" required />
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-4 pt-2">
        <Button className="w-full bg-indigo-600 hover:bg-indigo-700">
          Sign In
        </Button>
        <div className="text-center text-sm text-slate-500">
          Don't have an account?{" "}
          <NextLink href={`/${locale}/auth/register`} className="font-medium text-indigo-600 hover:text-indigo-500">
            Sign up
          </NextLink>
        </div>
      </CardFooter>
    </Card>
  );
}

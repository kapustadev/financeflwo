"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useParams } from "next/navigation";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import NextLink from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const { locale } = useParams();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (res?.error) {
        setError("Invalid email or password");
      } else {
        router.push(`/${locale}/dashboard`);
        router.refresh();
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="gradient-card relative overflow-hidden rounded-[2rem] shadow-2xl shadow-indigo-500/20 p-px">
      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent z-0" />
      <Card className="relative z-10 border-0 bg-white/95 backdrop-blur-xl rounded-[calc(2rem-1px)]">
        <CardHeader className="space-y-3 text-center pb-8 pt-8">
          <CardTitle className="text-3xl font-black bg-gradient-to-r from-slate-900 to-indigo-900 bg-clip-text text-transparent">
            Welcome Back
          </CardTitle>
          <CardDescription className="text-slate-500 font-medium text-base">
            Sign in to control your finances
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-5 px-8">
            {error && (
              <div className="bg-red-50 border border-red-100 text-red-600 p-4 rounded-2xl text-sm font-medium text-center">
                {error}
              </div>
            )}
            <div className="space-y-2.5">
              <Label htmlFor="email" className="text-slate-700 font-semibold">Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="john@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
                disabled={loading}
                className="h-12 rounded-xl bg-slate-50 border-slate-200 focus-visible:ring-indigo-500"
              />
            </div>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-slate-700 font-semibold">Password</Label>
                <NextLink href={`/${locale}/auth/reset`} className="text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors">
                  Forgot password?
                </NextLink>
              </div>
              <Input 
                id="password" 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
                disabled={loading}
                className="h-12 rounded-xl bg-slate-50 border-slate-200 focus-visible:ring-indigo-500"
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-5 pt-6 pb-8 px-8">
            <Button type="submit" className="w-full h-14 text-base font-bold gradient-primary text-white rounded-xl shadow-lg shadow-indigo-500/30 hover:opacity-90 transition-opacity" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </Button>
            <div className="text-center text-sm font-medium text-slate-500">
              Don't have an account?{" "}
              <NextLink href={`/${locale}/auth/register`} className="font-bold text-indigo-600 hover:text-indigo-700 transition-colors">
                Sign up
              </NextLink>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}

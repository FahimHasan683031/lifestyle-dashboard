/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import { useState } from "react";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuthContext } from "@/contexts/AuthContext";
import { myFetch } from "@/utils/myFetch";

export function LoginForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const router = useRouter();
  const redirect = useSearchParams().get("redirect");
  const { setToken, setUser } = useAuthContext();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.loading("Logging in...", {
      id: "login",
    });

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");

    try {
      const res = await myFetch("/auth/admin-login", {
        method: "POST",
        body: { email, password },
      });

      if (res.success) {
        const token = res.data?.accessToken || res.data?.token;
        if (token) {
          setToken(token);

          // Attempt to extract or fetch user profile data
          let userProfile = res.data?.user;
          if (!userProfile) {
            const profileRes = await myFetch("/user/profile", { token });
            if (profileRes.success && profileRes.data) {
              userProfile = profileRes.data;
            }
          }

          if (userProfile) {
            setUser(JSON.stringify(userProfile));
          }

          toast.success("Login successful", { id: "login" });
          router.push(redirect || "/");
          router.refresh();
        } else {
          toast.error("Authentication failed: No token returned", { id: "login" });
        }
      } else {
        toast.error(res.message || res.error || "Login failed", { id: "login" });
      }
    } catch (error: unknown) {
      console.error("Error during login:", error);
      toast.error("An error occurred. Please try again.", { id: "login" });
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="py-8 px-4 md:px-10 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border-0 border-t-[6px] border-t-[#fcd978] rounded-3xl bg-white">
        <CardHeader className="text-center space-y-6 pb-8">
          <div className="flex justify-center relative w-[160px] h-[55px] mx-auto">
            <Image src="/logo.png" alt="logo" fill className="object-contain" priority />
          </div>
          <CardTitle className="text-[28px] font-bold text-[#333333]">Sign In</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-6">
              <div className="grid gap-6">
                {/* email */}
                <div className="grid gap-2">
                  <Label htmlFor="email" className="text-[15px] text-[#111111] font-normal">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="User@Gmail.Com"
                    required
                    className="bg-white border border-[#E5E5E5] shadow-sm h-12 rounded-lg px-4 text-[#888888] placeholder:text-[#BBBBBB] focus-visible:ring-1 focus-visible:ring-[#fcd978]"
                  />
                </div>
                {/* password */}
                <div className="grid gap-2">
                  <div className="flex items-center">
                    <Label htmlFor="password" className="text-[15px] text-[#111111] font-normal">Password</Label>
                  </div>
                  <div className="relative">
                    <Input
                      id="password"
                      name="password"
                      type={`${isPasswordVisible ? "text" : "password"}`}
                      placeholder="******************"
                      required
                      className="bg-white border border-[#E5E5E5] shadow-sm h-12 rounded-lg px-4 text-[#888888] placeholder:text-[#BBBBBB] focus-visible:ring-1 focus-visible:ring-[#fcd978] pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                      className="text-[#BBBBBB] absolute right-4 top-[14px] hover:text-[#888888] transition-colors"
                    >
                      {isPasswordVisible ? <EyeOffIcon className="h-[20px] w-[20px]" /> : <EyeIcon className="h-[20px] w-[20px]" />}
                    </button>
                  </div>
                </div>
                {/* remember checkbox */}
                <div className="flex justify-end items-center mt-[-10px]">
                  <Link
                    href="forgot-password"
                    className="text-[14px] text-[#111111] font-bold hover:text-[#6F4E37] transition-colors"
                  >
                    Forgot Password?
                  </Link>
                </div>
                {/* submit button */}
                <Button type="submit" className="w-full bg-[#fcd978] hover:bg-[#fcd978]/90 text-white font-bold text-[18px] h-12 rounded-lg shadow-sm border-none transition-colors mt-2">
                  Sign In
                </Button>
              </div>
              {/* link to sign up */}
              {/* <div className="text-center text-sm md:mt-6">
                Don&apos;t have any account?{" "}
                <Link
                  href="/sign-up"
                  className="font-medium text-primary-foreground hover:underline underline-offset-4"
                >
                  Sign Up
                </Link>
              </div> */}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

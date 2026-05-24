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
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import BackButton from "@/components/shared/back-button";
import { myFetch } from "@/utils/myFetch";

export function ForgotPasswordForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.loading("Sending...", {
      id: "forgot-password-toast",
    });

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email");

    try {
      const res = await myFetch("/auth/forget-password", {
        method: "POST",
        body: { email },
      });

      if (res.success) {
        toast.success("OTP sent to your email", { id: "forgot-password-toast" });
        router.push(`/otp-verify?email=${email}`);
      } else {
        toast.error(res.message || res.error || "Failed to send OTP", {
          id: "forgot-password-toast",
        });
      }
    } catch (error: unknown) {
      console.error("Error sending OTP:", error);
      toast.error("An unexpected error occurred. Please try again.", {
        id: "forgot-password-toast",
      });
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="py-8 px-4 md:px-10 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border-0 border-t-[6px] border-t-[#fcd978] rounded-3xl bg-white relative">
        <CardHeader className="text-center space-y-6 pt-8 pb-8">
          <span className="absolute left-6 top-6">
            <BackButton />
          </span>
          <div className="flex justify-center relative w-[160px] h-[55px] mx-auto">
            <Image src="/logo.png" alt="logo" fill className="object-contain" priority />
          </div>
          <CardTitle className="text-[28px] font-bold text-[#333333]">Forgot Password</CardTitle>
          <CardDescription className="text-[#888888] text-[15px]">
            Enter Your Registered Email To Get Password Reset Instruction.
          </CardDescription>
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
                {/* submit button */}
                <Button type="submit" className="w-full bg-[#fcd978] hover:bg-[#fcd978]/90 text-white font-bold text-[18px] h-12 rounded-lg shadow-sm border-none transition-colors mt-2">
                  Continue
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

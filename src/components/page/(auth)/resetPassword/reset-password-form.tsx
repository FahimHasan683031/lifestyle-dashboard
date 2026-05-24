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
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { myFetch } from "@/utils/myFetch";

// zod schema for form validation
const FormSchema = z
  .object({
    newPassword: z.string().min(8, {
      message: "Password must be at least 8 characters long",
    }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Password not matched",
    path: ["confirmPassword"], // Error will be shown on the confirmPassword field
  });

export function ResetPasswordForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfPasswordVisible, setIsConfPasswordVisible] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams?.get("token");

  // define form
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
  });

  // handle form submit
  const onSubmit = async (values: z.infer<typeof FormSchema>) => {
    toast.loading("Reseting...", {
      id: "reset-password-toast",
    });

    try {
      const res = await myFetch(`/auth/reset-password?token=${token}`, {
        method: "POST",
        body: {
          newPassword: values.newPassword,
          confirmPassword: values.confirmPassword,
        },
      });

      if (res.success) {
        toast.success("Password reset successfully", {
          id: "reset-password-toast",
        });
        router.push(`/login`);
      } else {
        toast.error(res.message || res.error || "Failed to reset password", {
          id: "reset-password-toast",
        });
      }
    } catch (error: unknown) {
      console.error("Error resetting password:", error);
      toast.error("An unexpected error occurred. Please try again.", {
        id: "reset-password-toast",
      });
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="py-8 px-4 md:px-10 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border-0 border-t-[6px] border-t-[#fcd978] rounded-3xl bg-white">
        <CardHeader className="text-center space-y-6 pb-8">
          <div className="flex justify-center relative w-[160px] h-[55px] mx-auto">
            <Image src="/logo.png" alt="logo" fill className="object-contain" priority />
          </div>
          <CardTitle className="text-[28px] font-bold text-[#333333]">Reset Password</CardTitle>
          <CardDescription className="text-[#888888] text-[15px]">
            Please enter your new password to continue
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div className="grid gap-6">
                {/* new password */}
                <FormField
                  control={form.control}
                  name="newPassword"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex items-center">
                        <Label htmlFor="password" className="text-[15px] text-[#111111] font-normal">New Password</Label>
                      </div>
                      <FormControl>
                        <div className="relative">
                          <Input
                            id="password"
                            type={`${isPasswordVisible ? "text" : "password"}`}
                            placeholder="******************"
                            className="bg-white border border-[#E5E5E5] shadow-sm h-12 rounded-lg px-4 text-[#888888] placeholder:text-[#BBBBBB] focus-visible:ring-1 focus-visible:ring-[#fcd978] pr-12"
                            {...field}
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setIsPasswordVisible(!isPasswordVisible)
                            }
                            className="text-[#BBBBBB] absolute right-4 top-[14px] hover:text-[#888888] transition-colors"
                          >
                            {isPasswordVisible ? <EyeOffIcon className="h-[20px] w-[20px]" /> : <EyeIcon className="h-[20px] w-[20px]" />}
                          </button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {/* confirm new password */}
                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex items-center">
                        <Label htmlFor="conf-password" className="text-[15px] text-[#111111] font-normal">Confirm Password</Label>
                      </div>
                      <FormControl>
                        <div className="relative">
                          <Input
                            id="conf-password"
                            type={`${
                              isConfPasswordVisible ? "text" : "password"
                            }`}
                            placeholder="******************"
                            className="bg-white border border-[#E5E5E5] shadow-sm h-12 rounded-lg px-4 text-[#888888] placeholder:text-[#BBBBBB] focus-visible:ring-1 focus-visible:ring-[#fcd978] pr-12"
                            {...field}
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setIsConfPasswordVisible(!isConfPasswordVisible)
                            }
                            className="text-[#BBBBBB] absolute right-4 top-[14px] hover:text-[#888888] transition-colors"
                          >
                            {isConfPasswordVisible ? (
                              <EyeOffIcon className="h-[20px] w-[20px]" />
                            ) : (
                              <EyeIcon className="h-[20px] w-[20px]" />
                            )}
                          </button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {/* submit button */}
                <Button type="submit" className="w-full bg-[#fcd978] hover:bg-[#fcd978]/90 text-white font-bold text-[18px] h-12 rounded-lg shadow-sm border-none transition-colors mt-2">
                  Reset
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}

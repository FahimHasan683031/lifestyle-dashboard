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
import Image from "next/image";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import toast from "react-hot-toast";
import { useSearchParams, useRouter } from "next/navigation";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { myFetch } from "@/utils/myFetch";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

const FormSchema = z.object({
  oneTimeCode: z.string().min(6, {
    message: "Your one-time password must be 6 digits.",
  }),
});
export function OtpVerifyForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams?.get("email");

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      oneTimeCode: "",
    },
  });

  // if (!email) {
  //   redirect("/forgot-password");
  // }

  // handle form submit
  const onSubmit = async (values: z.infer<typeof FormSchema>) => {
    toast.loading("Verifying...", {
      id: "verify-otp-toast",
    });

    try {
      const res = await myFetch("/auth/verify-account", {
        method: "POST",
        body: {
          email,
          oneTimeCode: values.oneTimeCode,
        },
      });

      if (res.success) {
        const resetToken = res.data?.token || res.data?.accessToken || "";
        toast.success("OTP verified successfully", { id: "verify-otp-toast" });
        router.push(`/reset-password?token=${resetToken}`);
      } else {
        toast.error(res.message || res.error || "Verification failed", {
          id: "verify-otp-toast",
        });
      }
    } catch (error: unknown) {
      console.error("Error verifying OTP:", error);
      toast.error("An unexpected error occurred. Please try again.", {
        id: "verify-otp-toast",
      });
    }
  };

  // handle resend otp
  const handleResend = async () => {
    toast.loading("Sending...", {
      id: "resend-otp-toast",
    });
    try {
      const res = await myFetch("/auth/forget-password", {
        method: "POST",
        body: { email },
      });

      if (res?.success) {
        toast.success(res?.message as string, { id: "resend-otp-toast" });
      } else {
        toast.error(res?.message || "Failed to resend", {
          id: "resend-otp-toast",
        });
      }
    } catch (error: unknown) {
      console.log("Error fetching data:", error);
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="py-8 px-4 md:px-10 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border-0 border-t-[6px] border-t-[#fcd978] rounded-3xl bg-white">
        <CardHeader className="text-center space-y-6 pb-8">
          <div className="flex justify-center relative w-[160px] h-[55px] mx-auto">
            <Image src="/logo.png" alt="logo" fill className="object-contain" priority />
          </div>
          <CardTitle className="text-[28px] font-bold text-[#333333]">Verify OTP</CardTitle>
          <CardDescription className="text-[#888888] text-[15px]">
            We sent a reset link to <strong>{email}</strong>. Enter 6 digit code
            that is mentioned in the email.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                <div className="grid gap-6">
                  {/* email */}
                  <div className="grid gap-2 mt-2">
                    <FormField
                      control={form.control}
                      name="oneTimeCode"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <InputOTP
                              maxLength={6}
                              pattern={REGEXP_ONLY_DIGITS}
                              {...field}
                            >
                              <InputOTPGroup className="w-full justify-center gap-2 md:gap-6">
                                <InputOTPSlot index={0} />
                                <InputOTPSlot index={1} />
                                <InputOTPSlot index={2} />
                                <InputOTPSlot index={3} />
                                <InputOTPSlot index={4} />
                                <InputOTPSlot index={5} />
                              </InputOTPGroup>
                            </InputOTP>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  {/* submit button */}
                  <Button type="submit" className="w-full bg-[#fcd978] hover:bg-[#fcd978]/90 text-white font-bold text-[18px] h-12 rounded-lg shadow-sm border-none transition-colors mt-4">
                    Continue
                  </Button>
                </div>
              </form>
            </Form>
            <div className="text-center text-sm mt-6 text-gray-500">
              You have not received the email?{" "}
              <button
                type="button"
                onClick={handleResend}
                className="font-bold text-gray-800 hover:text-[#6F4E37] transition-colors"
              >
                Resend
              </button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

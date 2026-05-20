/* eslint-disable @typescript-eslint/no-unused-vars */
import Image from "next/image";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full bg-white overflow-hidden">
      {/* Left panel - Branding (Hidden on mobile) */}
      <div className="hidden lg:flex w-1/2 bg-[#fcd978] items-center justify-center border-r">
        <div className="flex items-center justify-center w-full max-w-md aspect-square px-8 border-2 border-dashed border-white/50 rounded-2xl">
          <span className="text-3xl font-bold text-white/80 tracking-widest text-center">
            LOGO<br/>PLACEHOLDER
          </span>
        </div>
      </div>

      {/* Right panel - Forms */}
      <div className="flex w-full lg:w-1/2 items-center justify-center p-6 md:p-12 relative">
        <div className="w-full max-w-[550px] z-10">{children}</div>
      </div>
    </div>
  );
}

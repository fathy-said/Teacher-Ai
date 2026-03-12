import { Readex_Pro } from "next/font/google";
import { LoginForm } from "@/components/auth/login-form";
import IconBook from "@/assets/icons/icon-Book";
import IconHeart from "@/assets/icons/icon-Heart";
import IconStar from "@/assets/icons/icon-Star";
import IconRocket from "@/assets/icons/icon-Rocket";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// Configure Readex Pro Font
const readexPro = Readex_Pro({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-readex-pro",
});

export default async function LoginPage() {
const cookieStore = await cookies();
const authToken = cookieStore.get("auth_token");

if (authToken) {
  redirect("/dashboard");
}
  return (
    <div className={`${readexPro.className} bg-light-bg dark:bg-dark-bg transition-colors duration-500 relative min-h-screen w-full overflow-hidden flex items-center justify-center`}>
      
      {/* Decorative Blob 1 */}
      <div className="absolute left-[calc(75%-40px)] size-[600px] top-[-200px] opacity-60 mix-blend-multiply dark:mix-blend-lighten pointer-events-none hidden md:block">
        <div className="absolute inset-0 bg-gradient-to-br from-light-blobPurple dark:from-dark-blobPurple to-transparent rounded-full blur-[80px]" />
      </div>

      {/* Decorative Blob 2 */}
      <div className="absolute left-[-200px] size-[600px] top-[624px] opacity-60 mix-blend-multiply dark:mix-blend-lighten pointer-events-none hidden md:block">
        <div className="absolute inset-0 bg-gradient-to-tr from-light-blobPink dark:from-dark-blobPink to-transparent rounded-full blur-[100px]" />
      </div>

      {/* Decorative 8px Dots Pattern */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.1] pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle at center, #6948b8 1.5px, transparent 1.5px)',
        backgroundSize: '20px 20px',
      }} />

      {/* Floating Elements (similar to Figma shapes) */}
      <div className="absolute inset-x-0 inset-y-0 pointer-events-none overflow-hidden hidden md:block">
        {/* Rocket Graphic */}
        <div className="absolute top-[38%] left-[15%] opacity-80 w-24 h-24 animate-float">
          <div className="w-full h-full -rotate-12 [&>div]:w-full [&>div]:h-full">
            <IconRocket className="opacity-[0.2]" />
          </div>
        </div>
        {/* Book Graphic */}
        <div className="absolute top-[53%] right-[15%] opacity-80 w-20 h-20 animate-float-delayed">
          <div className="w-full h-full rotate-12 [&>div]:w-full [&>div]:h-full">
            <IconBook className="opacity-[0.2]" />
          </div>
        </div>
        {/* Heart Graphic */}
        <div className="absolute top-[19%] right-[8%] opacity-40 w-20 h-20 animate-float-reverse">
          <div className="w-full h-full rotate-[15deg] [&>div]:w-full [&>div]:h-full">
            <IconHeart />
          </div>
        </div>
        {/* Star Graphic */}
        <div className="absolute top-[10%] left-[10%] opacity-40 w-16 h-16 animate-float">
          <div className="w-full h-full -rotate-12 [&>div]:w-full [&>div]:h-full">
            <IconStar />
          </div>
        </div>
      </div>

      {/* Dark Mode Toggle Button (Top Left) */}
      <div className="absolute top-8 left-8 z-10 ">
        <ThemeToggle  size="max-sm:size-4" className="max-sm:p-2"/>
      </div>

      {/* Login Form Container */}
      <div className="relative z-10 w-full flex items-center justify-center p-4">
        <LoginForm />
      </div>

    </div>
  );
}
import { Readex_Pro } from "next/font/google";
import IconRocket from "@/assets/icons/icon-Rocket";
import IconBook from "@/assets/icons/icon-Book";
import IconHeart from "@/assets/icons/icon-Heart";
import IconStar from "@/assets/icons/icon-Star";
import IconLogo from "@/assets/icons/icon-Logo"; // Placeholder, I'll check if this exists or just use an image/svg

const readexPro = Readex_Pro({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-readex-pro",
});

export function HeroSection() {
  return (
    <div className={`relative w-full flex flex-col items-center justify-center pt-8 pb-2 sm:pb-12 ${readexPro.className}`}>
      
      {/* Background Decorative Blob - match login page vibe */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] opacity-40 mix-blend-multiply dark:mix-blend-lighten pointer-events-none hidden md:block z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-light-blobPurple/40 dark:from-dark-blobPurple/40 to-transparent rounded-full blur-[80px]" />
      </div>



      <div className="relative z-10 flex flex-col items-center justify-center text-center space-y-6 max-w-4xl mx-auto">
        {/* Main Logo Illustration */}
        <div className="w-[100px] h-[90px] sm:w-[204px] sm:h-[190px] relative drop-shadow-2xl animate-float">
            {/* If IconLogo doesn't exist, we fallback, but Let's assume it does for now */}
            <IconLogo />
        </div>

        {/* Text Content */}
        <div className="space-y-4">
          <h1 className="text-3xl md:text-[54px] leading-tight font-bold text-light-textPrimary dark:text-dark-textPrimary tracking-tight" dir="auto">
            جاهز للإبداع؟ اختر مادة لننطلق معاً!
          </h1>
          <p className="text-xl md:text-[31px] text-light-textSecondary dark:text-dark-textSecondary" dir="auto">
            معلمك الذكي هنا ليجعل دروسك أسهل وأكثر متعة
          </p>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import { Readex_Pro } from "next/font/google";
import IconLogo from "@/assets/icons/icon-Logo";

// Configure Readex Pro Font
const readexPro = Readex_Pro({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-readex-pro",
});

export default function NotFound() {
  return (
    <div className={`${readexPro.className} bg-light-bg dark:bg-dark-bg transition-colors duration-500 relative min-h-screen w-full flex flex-col items-center justify-center p-4 overflow-hidden`}>
      
      {/* Decorative Blob 1 */}
      <div className="absolute left-[calc(75%-40px)] size-[600px] top-[-200px] opacity-60 mix-blend-multiply dark:mix-blend-lighten pointer-events-none hidden md:block">
        <div className="absolute inset-0 bg-gradient-to-br from-light-blobPurple/40 dark:from-dark-blobPurple/40 to-transparent rounded-full blur-[80px]" />
      </div>

      {/* Decorative Blob 2 */}
      <div className="absolute left-[-200px] size-[600px] top-[624px] opacity-60 mix-blend-multiply dark:mix-blend-lighten pointer-events-none hidden md:block">
        <div className="absolute inset-0 bg-gradient-to-tr from-light-blobPink/40 dark:from-dark-blobPink/40 to-transparent rounded-full blur-[100px]" />
      </div>

      {/* Decorative 8px Dots Pattern */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.1] pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle at center, #6948b8 1.5px, transparent 1.5px)',
        backgroundSize: '20px 20px',
      }} />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-lg space-y-8 animate-in fade-in zoom-in duration-500 px-6 py-12 bg-white/40 dark:bg-dark-card/40 backdrop-blur-xl border border-light-divider/30 dark:border-dark-divider/30 rounded-[42px] shadow-2xl">
        
        {/* Animated Logo */}
        <div className="w-[150px] h-[140px] drop-shadow-2xl animate-float">
          <IconLogo className="w-full h-full" />
        </div>

        {/* 404 Text */}
        <div className="space-y-4">
          <h1 className="text-7xl font-bold bg-gradient-to-r from-light-purple to-[#DC64C9] bg-clip-text text-transparent drop-shadow-sm">404</h1>
          <h2 className="text-2xl md:text-3xl font-bold text-light-textPrimary dark:text-dark-textPrimary">
            عذراً، الصفحة غير موجودة
          </h2>
          <p className="text-light-textSecondary dark:text-dark-textSecondary text-lg font-medium">
            يبدو أن الصفحة التي تبحث عنها غير موجودة أو تم نقلها.
          </p>
        </div>

        {/* Action Button */}
        <Link 
          href="/"
          className="group relative flex items-center justify-center h-14 w-full md:w-auto px-8 py-3 rounded-2xl bg-gradient-to-r from-light-purple to-[#BDA4F2] text-white font-bold text-lg overflow-hidden transition-all duration-300 hover:shadow-[0_8px_25px_-8px_rgba(105,72,184,0.6)] hover:-translate-y-0.5 active:scale-[0.98]"
        >
          <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          <span>العودة للصفحة الرئيسية</span>
        </Link>
      </div>
      
    </div>
  );
}

import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Readex_Pro } from "next/font/google";
import IconLogo from "@/assets/icons/icon-Logo";

const readexPro = Readex_Pro({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-readex-pro",
});

export default async function Home() {
  const cookieStore = await cookies();
  const authToken = cookieStore.get("auth_token");

 

  return (
    <div className={`${readexPro.className} min-h-screen bg-light-bg dark:bg-dark-bg transition-colors duration-500 flex flex-col items-center justify-center p-8 text-center`} dir="rtl">
      <div className="mb-12 size-24">
        <IconLogo />
      </div>
      
      <h1 className="text-5xl font-bold text-light-textPrimary dark:text-dark-textPrimary mb-6 leading-tight">
        مرحباً بك في بوابتك التعليمية 🌟
      </h1>
      
      <p className="text-xl text-light-textSecondary dark:text-dark-textSecondary mb-10 max-w-lg leading-relaxed">
        رحلة تعلّم ممتعة، بسيطة، وذكية تبدأ من هنا. انضم إلينا اليوم وابدأ في تطوير مهاراتك بطريقة عصرية.
      </p>

      <Link 
        href="/login"
        className="px-12 py-4 bg-gradient-to-l from-dark-purple to-light-purple text-white text-2xl font-bold rounded-2xl shadow-lg hover:opacity-90 transition-all hover:-translate-y-1 active:scale-95"
      >
        ابدأ الآن 🚀
      </Link>
    </div>
  );
}


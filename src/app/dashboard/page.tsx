import { Readex_Pro } from "next/font/google";

const readexPro = Readex_Pro({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-readex-pro",
});

export default function DashboardPage() {
  return (
    <div className={`${readexPro.className} min-h-screen bg-light-bg dark:bg-dark-bg transition-colors duration-500 flex flex-col items-center justify-center p-8 text-center`}>
      <h1 className="text-4xl font-bold text-light-textPrimary dark:text-dark-textPrimary mb-4">
        لوحة التحكم 🚀
      </h1>
      <p className="text-xl text-light-textSecondary dark:text-dark-textSecondary">
        مرحباً بك في لوحة تحكم بطلنا! جارٍ العمل على تطوير المزيد من الميزات...
      </p>
      
      <div className="mt-12 bg-white dark:bg-dark-card p-8 rounded-[24px] shadow-lg max-w-md w-full">
        <p className="text-light-purple dark:text-dark-textSecondary font-medium">
          تم تسجيل الدخول بنجاح! 🎉
        </p>
      </div>

      <a 
        href="/login" 
        className="mt-8 text-light-purple hover:underline dark:text-dark-textSecondary"
      >
        العودة لتسجيل الخروج
      </a>
    </div>
  );
}

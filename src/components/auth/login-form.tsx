"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, Loader2, LockKeyhole, Mail, Rocket } from "lucide-react";
import { loginSchema, LoginFormData } from "@/lib/validation/auth.schema";
import { loginAction } from "@/actions/auth";
import IconLogo from "@/assets/icons/icon-Logo";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import IconRocketBtn from "@/assets/icons/icon-Rocket-btn";

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const isLoading = form.formState.isSubmitting;

  async function onSubmit(data: LoginFormData) {
    setServerError(null);
    try {
      const result = await loginAction(data);
      if (!result.success) {
        setServerError(result.message || "حدث خطأ غير متوقع");
        return;
      }
      setIsSuccess(true);
      // Wait a moment before redirect
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 1500);
    } catch (error) {
      setServerError("فشل الاتصال بالخادم. يرجى المحاولة لاحقاً");
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white dark:bg-dark-card rounded-[24px] shadow-[0px_0px_30px_0px_rgba(0,0,0,0.1)] dark:shadow-[0px_0px_30px_0px_rgba(0,0,0,0.5)] w-[520px] max-w-[95%] relative overflow-hidden transition-colors duration-500"
    >
      <div className="px-6 sm:px-10 sm:py-11 py-6 flex flex-col items-center w-full">
        {/* Logo/Icon Container */}
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="sm:mb-8 mb-4"
        >
          <div className="sm:size-[100px] size-[80px]  flex items-center justify-center [&>div]:w-full [&>div]:h-full">
            <IconLogo />
          </div>
        </motion.div>

        {/* Header Texts */}
        <div className="flex flex-col gap-2 items-center text-center w-full mb-8">
          <h1 className="sm:text-[40px] text-[32px] font-bold text-light-textPrimary dark:text-dark-textPrimary leading-tight transition-colors duration-500">
             أهلاً بك يا بطل! <span className="inline-block animate-wave">👋</span>
          </h1>
          <p className="sm:text-[20px] text-[16px] font-medium text-light-textSecondary dark:text-dark-textSecondary leading-relaxed transition-colors duration-500">
            جاهز تبدأ رحلة التعلّم الذكي والممتع؟
          </p>
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="w-full flex flex-col gap-6"
            dir="rtl"
          >
            <div className="flex flex-col gap-6 w-full">
              {/* Email Field */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <div className="flex gap-1 justify-start mb-2 items-center">
                      <label className="text-light-purple dark:text-dark-textSecondary sm:text-lg text-base font-medium leading-none transition-colors duration-500">
                        البريد الإلكتروني
                      </label>
                                            <span className="text-[#dc64c9] sm:text-lg text-base leading-none">*</span>

                    </div>
                    <FormControl>
                      <div className="relative group">
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-light-muted dark:text-dark-muted group-focus-within:text-light-purple dark:group-focus-within:text-dark-purple transition-colors">
                          <Mail className="size-5" />
                        </div>
                        <Input
                          placeholder="أدخل البريد الإلكتروني الخاص بك"
                          className="bg-light-inputBg dark:bg-dark-inputBg border-0 h-14 rounded-2xl pr-12 pl-4 text-right sm:text-lg text-base text-light-textPrimary dark:text-white placeholder:text-light-muted dark:placeholder:text-dark-muted focus-visible:ring-2 focus-visible:ring-light-purple/40 dark:focus-visible:ring-dark-purple/40 shadow-none transition-all"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage className="text-red-500 font-medium pr-1" />
                  </FormItem>
                )}
              />

              {/* Password Field */}
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <div className="flex gap-1 justify-start mb-2 items-center">
                      <label className="text-light-purple dark:text-dark-textSecondary sm:text-lg text-base font-medium leading-none transition-colors duration-500">
                        كلمة المرور
                      </label>
                                            <span className="text-[#dc64c9] sm:text-lg text-base leading-none">*</span>

                    </div>
                    <FormControl>
                      <div className="relative group">
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-light-muted dark:text-dark-muted group-focus-within:text-light-purple dark:group-focus-within:text-dark-purple transition-colors">
                          <LockKeyhole className="size-5" />
                        </div>
                        <Input
                          type={showPassword ? "text" : "password"}
                          placeholder="أدخل كلمة المرور الخاصة بك"
                          className="bg-light-inputBg dark:bg-dark-inputBg border-0 h-14 rounded-2xl pr-12 pl-12 text-right sm:text-lg text-base text-light-textPrimary dark:text-white placeholder:text-light-muted dark:placeholder:text-dark-muted focus-visible:ring-2 focus-visible:ring-light-purple/40 dark:focus-visible:ring-dark-purple/40 shadow-none transition-all"
                          {...field}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-light-muted dark:text-dark-muted hover:text-light-purple dark:hover:text-dark-purple transition-colors rounded-full p-1 focus:outline-none focus:ring-2 focus:ring-light-purple/40"
                          aria-label={showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"}
                        >
                          {showPassword ? (
                            <EyeOff className="size-5" />
                          ) : (
                            <Eye className="size-5" />
                          )}
                        </button>
                      </div>
                    </FormControl>
                    <FormMessage className="text-red-500 font-medium pr-1" />
                  </FormItem>
                )}
              />
            </div>

            <AnimatePresence>
              {serverError && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-red-50 text-red-600 px-4 py-3 rounded-xl border border-red-100 flex items-center justify-between"
                >
                  <p className="text-sm font-bold w-full text-center">{serverError}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit Button */}
            <motion.div whileTap={!isLoading ? { scale: 0.98 } : {}}>
              <Button
                type="submit"
                disabled={isLoading || isSuccess}
                className="w-full flex items-center border-none justify-center gap-3 h-12 sm:h-14 rounded-2xl bg-gradient-to-l from-dark-purple to-light-textSecondary hover:opacity-90 transition-opacity shadow-[0px_4px_15px_0px_rgba(85,49,168,0.3)] text-white sm:text-[22px] text-[16px] font-bold mt-2"
              >
                {isLoading || isSuccess ? (
                  <Loader2 className="animate-spin size-6" />
                ) : (
                  <>
                    <span>ابدأ التعلّم الآن</span>
                                        <IconRocketBtn/>

                  </>
                )}
              </Button>
            </motion.div>

            {/* Below Button Area */}
            <div className="flex flex-col gap-4 sm:gap-6 mt-2 items-center w-full">
              <a
                href="#"
                className="text-light-purple dark:text-dark-textSecondary sm:text-[15px] text-[12px] hover:underline font-medium hover:text-light-textSecondary dark:hover:text-white transition-colors duration-500"
              >
                نسيت كلمة المرور؟
              </a>

              <div className="w-full h-px bg-light-divider dark:bg-dark-divider transition-colors duration-500" />

              <p className="text-light-purple dark:text-dark-textSecondary sm:text-lg text-[12px] font-bold flex items-center gap-1 justify-center transition-colors duration-500">
                ليس لديك حساب؟{" "}
                <a href="#" className="hover:underline hover:text-light-pink transition-colors">
                  أنشئ حسابك الآن 🌟
                </a>
              </p>
            </div>
          </form>
        </Form>
      </div>
    </motion.div>
  );
}

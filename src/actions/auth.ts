"use server";

import { loginSchema, LoginFormData } from "@/lib/validation/auth.schema";
import { cookies } from "next/headers";

export async function loginAction(data: LoginFormData) {
  const result = loginSchema.safeParse(data);

  if (!result.success) {
    return {
      success: false,
      errors: result.error.flatten().fieldErrors,
      message: "فشل التحقق من البيانات",
    };
  }

  // Simulate authentication (delay)
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Dummy login logic
  if (result.data.email === "test@example.com" && result.data.password === "123456") {
    return {
      success: false,
      message: "بيانات الدخول غير صحيحة",
    };
  }

  const cookieStore = await cookies();
  cookieStore.set("auth_token", "dummy-auth-token-123", {
    path: "/",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });

  return {
    success: true,
    message: "تم تسجيل الدخول بنجاح",
  };
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete("auth_token");
}

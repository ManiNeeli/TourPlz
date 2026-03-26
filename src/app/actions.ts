
"use server";

import { redirect } from "next/navigation";
import { createUser, getUserByUsername } from "@/lib/users";

export async function login(prevState: { error: string } | null, formData: FormData): Promise<{ error: string }> {
  const username = formData.get("username") as string;
  const password = formData.get("password") as string;

  const user = getUserByUsername(username);

  if (user && user.password === password) {
    redirect("/dashboard/places?success=true");
  }

  // A more generic error message for security
  return {
    error: "Invalid username or password. Please try again.",
  };
}

export async function signup(prevState: { error: string } | null, formData: FormData): Promise<{ error: string } | void> {
  const name = formData.get("name") as string;
  const username = formData.get("username") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  try {
    createUser({ name, username, email, password });
  } catch (e: any) {
    return {
      error: e.message,
    };
  }

  redirect("/login?signup=success");
}

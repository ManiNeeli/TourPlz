
"use client";

import Link from "next/link";
import { User, AtSign, Lock, Loader2 } from "lucide-react";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import { signup } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/logo";
import { PublicHeader } from "@/components/public-header";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const initialState = null;

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" className="w-full" disabled={pending} variant="brand">
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {pending ? "Signing up..." : "Sign Up"}
    </Button>
  );
}

export default function SignupPage() {
  const [state, formAction] = useActionState(signup, initialState);
  
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicHeader />
      <main className="flex-1">
        <div className="w-full lg:grid lg:min-h-[calc(100vh-4rem)] lg:grid-cols-2">
          <div className="hidden bg-muted lg:flex items-center justify-center p-10">
            <Logo className="h-48 w-48" />
          </div>
          <div className="flex items-center justify-center py-12">
            <div className="mx-auto grid w-[400px] gap-8">
              <div className="grid gap-4 text-center">
                <Logo className="mx-auto" />
                <h1 className="text-3xl font-bold font-headline">Create an Account</h1>
                <p className="text-balance text-muted-foreground">
                  Join TourPlz to start your next adventure.
                </p>
              </div>
              <form action={formAction} className="grid gap-6">
                <div className="grid gap-4">
                   {state?.error && (
                    <Alert variant="destructive">
                      <AlertTitle>Signup Failed</AlertTitle>
                      <AlertDescription>{state.error}</AlertDescription>
                    </Alert>
                  )}
                  <div className="grid gap-2">
                    <Label htmlFor="name">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input id="name" name="name" placeholder="John Doe" required className="pl-10"/>
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="username">Username</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input id="username" name="username" placeholder="johndoe" required className="pl-10"/>
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                      <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="m@example.com"
                        required
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input id="password" name="password" type="password" required className="pl-10" />
                    </div>
                  </div>
                </div>
                <SubmitButton />
              </form>
              <div className="mt-4 text-center text-sm">
                Already have an account?{" "}
                <Link href="/login" className="underline text-primary">
                  Log in
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

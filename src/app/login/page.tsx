"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/";
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "shopper@example.com",
      password: "password",
    },
  });

  const onSubmit = async (values: LoginForm) => {
    const result = await signIn("credentials", {
      ...values,
      redirect: false,
      callbackUrl,
    });

    if (result?.error) {
      setError("root", { message: "Unable to sign in with those details." });
      return;
    }

    router.push(callbackUrl);
    router.refresh();
  };

  return (
    <main className="container mx-auto flex min-h-[70vh] items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-box border border-base-200 bg-base-100 p-8 shadow-sm">
        <h1 className="text-3xl font-bold">Sign in</h1>
        <p className="mt-2 text-sm text-base-content/70">
          Use the demo form or connect OAuth credentials in your environment.
        </p>

        <form className="mt-8 space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <label className="form-control">
            <span className="label-text mb-2">Email</span>
            <input
              className="input input-bordered"
              type="email"
              {...register("email")}
            />
            {errors.email && (
              <span className="text-sm text-error mt-1">
                {errors.email.message}
              </span>
            )}
          </label>

          <label className="form-control">
            <span className="label-text mb-2">Password</span>
            <input
              className="input input-bordered"
              type="password"
              {...register("password")}
            />
            {errors.password && (
              <span className="text-sm text-error mt-1">
                {errors.password.message}
              </span>
            )}
          </label>

          {errors.root && (
            <p className="text-sm text-error">{errors.root.message}</p>
          )}

          <button className="btn btn-primary btn-block" disabled={isSubmitting}>
            {isSubmitting ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="divider">or</div>
        <div className="grid gap-3">
          <button className="btn btn-outline" onClick={() => signIn("google")}>
            Continue with Google
          </button>
          <button
            className="btn btn-outline"
            onClick={() => signIn("facebook")}
          >
            Continue with Facebook
          </button>
        </div>

        <p className="mt-6 text-center text-sm">
          New here?{" "}
          <Link className="link link-primary" href="/register">
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

const registerSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters."),
    email: z.string().email("Enter a valid email address."),
    password: z.string().min(6, "Password must be at least 6 characters."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords must match.",
    path: ["confirmPassword"],
  });

type RegisterForm = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (values: RegisterForm) => {
    await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
    });
    router.push("/profile");
    router.refresh();
  };

  return (
    <main className="container mx-auto flex min-h-[70vh] items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-box border border-base-200 bg-base-100 p-8 shadow-sm">
        <h1 className="text-3xl font-bold">Create account</h1>
        <form className="mt-8 space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <label className="form-control">
            <span className="label-text mb-2">Name</span>
            <input className="input input-bordered" {...register("name")} />
            {errors.name && (
              <span className="text-sm text-error mt-1">
                {errors.name.message}
              </span>
            )}
          </label>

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

          <label className="form-control">
            <span className="label-text mb-2">Confirm password</span>
            <input
              className="input input-bordered"
              type="password"
              {...register("confirmPassword")}
            />
            {errors.confirmPassword && (
              <span className="text-sm text-error mt-1">
                {errors.confirmPassword.message}
              </span>
            )}
          </label>

          <button className="btn btn-primary btn-block" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm">
          Already have an account?{" "}
          <Link className="link link-primary" href="/login">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}

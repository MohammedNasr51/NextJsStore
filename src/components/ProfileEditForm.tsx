"use client";

import { defaultProfile, ProfileData, useProfileStore } from "@/store/useProfileStore";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Enter a valid email address."),
  phone: z.string().min(6, "Enter a valid phone number."),
  address: z.string().min(5, "Address must be at least 5 characters."),
});

export default function ProfileEditForm({
  initialProfile,
}: {
  initialProfile?: Partial<ProfileData>;
}) {
  const [saved, setSaved] = useState(false);
  const profile = useProfileStore((state) => state.profile);
  const updateProfile = useProfileStore((state) => state.updateProfile);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProfileData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      ...defaultProfile,
      ...initialProfile,
    },
  });

  useEffect(() => {
    reset({
      ...defaultProfile,
      ...profile,
      ...initialProfile,
    });
  }, [initialProfile, profile, reset]);

  const onSubmit = (values: ProfileData) => {
    updateProfile(values);
    setSaved(true);
  };

  return (
    <form
      className="rounded-box border border-base-200 bg-base-100 p-6 shadow-sm"
      onSubmit={handleSubmit(onSubmit)}
    >
      <h2 className="text-2xl font-bold mb-6">Profile Details</h2>
      <div className="grid gap-4 md:grid-cols-2">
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
          <span className="label-text mb-2">Phone</span>
          <input className="input input-bordered" {...register("phone")} />
          {errors.phone && (
            <span className="text-sm text-error mt-1">
              {errors.phone.message}
            </span>
          )}
        </label>
        <label className="form-control">
          <span className="label-text mb-2">Address</span>
          <input className="input input-bordered" {...register("address")} />
          {errors.address && (
            <span className="text-sm text-error mt-1">
              {errors.address.message}
            </span>
          )}
        </label>
      </div>
      <button className="btn btn-primary mt-6" disabled={isSubmitting}>
        Save changes
      </button>
      {saved && <span className="ml-4 text-sm text-success">Saved</span>}
    </form>
  );
}

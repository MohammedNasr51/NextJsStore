import OrderHistory from "@/components/OrderHistory";
import ProfileEditForm from "@/components/ProfileEditForm";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Profile - Victory Store",
  description: "Manage your profile and order history.",
};

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold">Your Profile</h1>
        <p className="mt-2 text-base-content/70">
          Manage your account details and review recent orders.
        </p>
      </div>

      <div className="grid gap-6">
        <ProfileEditForm
          initialProfile={{
            name: session?.user?.name ?? undefined,
            email: session?.user?.email ?? undefined,
          }}
        />
        <OrderHistory />
      </div>
    </main>
  );
}

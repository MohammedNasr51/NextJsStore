"use client";
export default function error({ error }: { error: Error }) {
  return (
    <div className="flex items-center justify-center min-h-[50vh] w-full">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Something went wrong!</h1>
        <p className="text-lg text-gray-600">{error.message}</p>
      </div>
    </div>
  );
}

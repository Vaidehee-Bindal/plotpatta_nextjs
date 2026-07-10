"use client";

export default function Error({ error, reset }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-3xl font-semibold text-gray-900">Something went wrong</h1>
      <p className="max-w-lg text-gray-600">{error?.message || "Please try again."}</p>
      <button className="rounded bg-green-700 px-5 py-2 font-medium text-white" onClick={reset}>
        Try again
      </button>
    </div>
  );
}



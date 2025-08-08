"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function CheckoutSuccessPage() {
  const params = useSearchParams();
  const id = params.get("id");

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
      <div className="mx-auto mb-6 w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
        <svg
          className="w-8 h-8 text-green-600"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>
      <h1 className="text-3xl font-bold mb-2">Thank you!</h1>
      <p className="text-gray-600 mb-6">
        Your order has been received{id ? ` (ID: ${id})` : ""}.
      </p>
      <div className="space-x-4">
        <Link
          href="/products"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg"
        >
          Continue shopping
        </Link>
        <Link
          href="/"
          className="inline-block text-gray-700 hover:text-gray-900 font-semibold py-2 px-4"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}

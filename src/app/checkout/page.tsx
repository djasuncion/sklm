"use client";

import { useState } from "react";
import { useCart, formatCartPrice } from "@/contexts/CartContext";
import { useToast } from "@/contexts/ToastContext";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { state, clearCart } = useCart();
  const { showToast } = useToast();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address_1: "",
    address_2: "",
    city: "",
    postal_code: "",
    country_code: "",
    note: "",
  });

  const isEmpty = state.items.length === 0;

  async function submit() {
    if (!form.email) {
      showToast("Email is required", "error");
      return;
    }
    if (isEmpty) {
      showToast("Cart is empty", "error");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/checkout/manual", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: { email: form.email, name: form.name, phone: form.phone },
          shipping: form.address_1
            ? {
                address_1: form.address_1,
                address_2: form.address_2,
                city: form.city,
                postal_code: form.postal_code,
                country_code: form.country_code || undefined,
              }
            : null,
          items: state.items.map((i) => ({
            variant_id: i.variantId,
            quantity: i.quantity,
          })),
          currency: state.currency,
          note: form.note,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Checkout failed");

      clearCart();
      showToast("Order submitted!", "success");
      router.push(`/checkout/success?id=${encodeURIComponent(data.id)}`);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Checkout failed";
      showToast(msg, "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              className="border rounded-md p-2"
              placeholder="Full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              className="border rounded-md p-2"
              placeholder="Email*"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <input
              className="border rounded-md p-2 md:col-span-2"
              placeholder="Phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              className="border rounded-md p-2 md:col-span-2"
              placeholder="Address line 1"
              value={form.address_1}
              onChange={(e) => setForm({ ...form, address_1: e.target.value })}
            />
            <input
              className="border rounded-md p-2 md:col-span-2"
              placeholder="Address line 2"
              value={form.address_2}
              onChange={(e) => setForm({ ...form, address_2: e.target.value })}
            />
            <input
              className="border rounded-md p-2"
              placeholder="City"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
            />
            <input
              className="border rounded-md p-2"
              placeholder="Postal code"
              value={form.postal_code}
              onChange={(e) =>
                setForm({ ...form, postal_code: e.target.value })
              }
            />
            <input
              className="border rounded-md p-2 md:col-span-2"
              placeholder="Country code (e.g., us, ph)"
              value={form.country_code}
              onChange={(e) =>
                setForm({ ...form, country_code: e.target.value })
              }
            />
          </div>

          <textarea
            className="border rounded-md p-2 w-full"
            placeholder="Notes (optional)"
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
          />
        </div>

        {/* Summary */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 h-fit">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Order Summary
          </h2>
          <div className="space-y-2 text-sm">
            {state.items.map((i) => (
              <div
                key={`${i.product.id}-${i.variantId}`}
                className="flex justify-between"
              >
                <span className="text-gray-700">
                  {i.product.title} x{i.quantity}
                </span>
                <span className="text-gray-900 font-medium">
                  {formatCartPrice(i.price * i.quantity, i.currency)}
                </span>
              </div>
            ))}
            <div className="border-t border-gray-200 pt-2 mt-2 flex justify-between text-base">
              <span className="font-semibold text-gray-900">Total</span>
              <span className="font-semibold text-gray-900">
                {formatCartPrice(state.totalAmount, state.currency)}
              </span>
            </div>
          </div>
          <button
            onClick={submit}
            disabled={loading || isEmpty}
            className="mt-6 w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200"
          >
            {loading ? "Submitting..." : "Place order"}
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart, formatCartPrice } from "@/contexts/CartContext";
import { useToast } from "@/contexts/ToastContext";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const { state, updateQuantity, removeItem, clearCart } = useCart();
  const { showToast } = useToast();
  const router = useRouter();

  const shippingEstimate = 0; // Placeholder
  const taxEstimate = Math.round(state.totalAmount * 0.0); // Placeholder
  const orderTotal = state.totalAmount + shippingEstimate + taxEstimate;

  const isEmpty = state.items.length === 0;

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
          Shopping Cart
        </h1>

        {isEmpty ? (
          <div className="text-center py-16">
            <svg
              className="w-20 h-20 text-gray-300 mx-auto mb-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17M17 13v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6.001"
              />
            </svg>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Your cart is empty
            </h2>
            <p className="text-gray-600 mb-8">
              Browse our products and add items to your cart.
            </p>
            <Link
              href="/products"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200 inline-block"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Items */}
            <div className="lg:col-span-2 space-y-4">
              {state.items.map((item) => (
                <div
                  key={`${item.product.id}-${item.variantId}`}
                  className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={
                          item.product.thumbnail || "/placeholder-product.jpg"
                        }
                        alt={item.product.title}
                        width={96}
                        height={96}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 truncate">
                        {item.product.title}
                      </h3>
                      <p className="text-sm text-gray-500">
                        Variant: {item.variantId || "default"}
                      </p>
                      <div className="mt-2 flex items-center gap-3">
                        <div className="flex items-center border rounded-md">
                          <button
                            aria-label="Decrease"
                            className="w-8 h-8 flex items-center justify-center text-gray-700 hover:bg-gray-100"
                            onClick={() => {
                              const next = item.quantity - 1;
                              updateQuantity(
                                item.product.id,
                                item.variantId,
                                next
                              );
                              if (next <= 0) {
                                showToast("Item removed from cart", "info");
                              }
                            }}
                          >
                            −
                          </button>
                          <span className="w-10 text-center" aria-live="polite">
                            {item.quantity}
                          </span>
                          <button
                            aria-label="Increase"
                            className="w-8 h-8 flex items-center justify-center text-gray-700 hover:bg-gray-100"
                            onClick={() => {
                              updateQuantity(
                                item.product.id,
                                item.variantId,
                                item.quantity + 1
                              );
                              showToast("Quantity updated", "success");
                            }}
                          >
                            +
                          </button>
                        </div>
                        <button
                          className="text-red-600 hover:text-red-800 text-sm"
                          onClick={() => {
                            removeItem(item.product.id, item.variantId);
                            showToast("Removed from cart", "info");
                          }}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-900">
                        {formatCartPrice(
                          item.price * item.quantity,
                          item.currency
                        )}
                      </div>
                      <div className="text-sm text-gray-500">
                        {formatCartPrice(item.price, item.currency)} each
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="flex justify-between">
                <button
                  className="text-gray-600 hover:text-gray-900 text-sm"
                  onClick={() => {
                    clearCart();
                    showToast("Cart cleared", "info");
                  }}
                >
                  Clear cart
                </button>
                <Link
                  href="/products"
                  className="text-blue-600 hover:text-blue-800 text-sm"
                >
                  Add more items
                </Link>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 h-fit">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Order Summary
              </h2>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-gray-600">Subtotal</dt>
                  <dd className="font-medium text-gray-900">
                    {formatCartPrice(state.totalAmount, state.currency)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Shipping estimate</dt>
                  <dd className="font-medium text-gray-900">
                    {formatCartPrice(shippingEstimate, state.currency)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Tax estimate</dt>
                  <dd className="font-medium text-gray-900">
                    {formatCartPrice(taxEstimate, state.currency)}
                  </dd>
                </div>
                <div className="border-t border-gray-200 pt-2 mt-2 flex justify-between text-base">
                  <dt className="font-semibold text-gray-900">Order total</dt>
                  <dd className="font-semibold text-gray-900">
                    {formatCartPrice(orderTotal, state.currency)}
                  </dd>
                </div>
              </dl>
              <button
                className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 disabled:opacity-50"
                onClick={() => router.push("/checkout")}
                disabled={isEmpty}
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

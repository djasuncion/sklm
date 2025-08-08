"use client";

import { useEffect, useState } from "react";
import { medusaClient, Product } from "@/lib/medusa";
import ProductCard from "@/components/ProductCard";
import { ProductGridSkeleton } from "@/components/LoadingSpinner";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [backendAvailable, setBackendAvailable] = useState(false);

  useEffect(() => {
    async function fetchProducts() {
      try {
        // First check if backend is available
        const isHealthy = await medusaClient.healthCheck();
        setBackendAvailable(isHealthy);

        if (isHealthy) {
          const response = await medusaClient.getProducts({ limit: 12 });
          setProducts(response.products);
        } else {
          // Use mock data when backend is not available
          setProducts(getMockProducts());
        }
      } catch (err) {
        console.error("Error fetching products:", err);
        setError(
          err instanceof Error ? err.message : "Failed to fetch products"
        );
        // Fallback to mock data
        setProducts(getMockProducts());
        setBackendAvailable(false);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Our Products
            </h1>
            <p className="text-xl text-gray-600">Loading our collection...</p>
          </div>
          <ProductGridSkeleton />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Our Products
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our carefully curated collection of quality products.
          </p>
        </div>

        {/* Backend Status Banner */}
        {!backendAvailable && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8">
            <div className="flex items-center">
              <svg
                className="w-5 h-5 text-yellow-600 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-yellow-800">
                <strong>Demo Mode:</strong> Medusa backend not available.
                Showing sample products.
              </span>
            </div>
          </div>
        )}

        {error && !backendAvailable && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
            <h3 className="text-blue-900 font-semibold mb-2">
              🚀 v0.3.0 - Medusa Integration Ready!
            </h3>
            <p className="text-blue-700">
              Backend integration is implemented and ready. Start your Medusa
              backend at
              <code className="bg-blue-100 px-2 py-1 rounded mx-1">
                http://localhost:9000
              </code>
              to see live products!
            </p>
          </div>
        )}

        {/* Products Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No Products Available
            </h3>
            <p className="text-gray-600">
              {backendAvailable
                ? "No products found in the catalog."
                : "Connect to Medusa backend to see products."}
            </p>
          </div>
        )}

        {/* Backend Connection Instructions */}
        {!backendAvailable && (
          <div className="mt-12 bg-gray-50 rounded-lg p-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              🔌 Connect to Medusa Backend
            </h3>
            <div className="text-sm text-gray-600 space-y-2">
              <p>
                <strong>To see live products:</strong>
              </p>
              <ol className="list-decimal list-inside space-y-1 ml-4">
                <li>
                  Start your Medusa backend server at{" "}
                  <code className="bg-gray-200 px-1 rounded">
                    http://localhost:9000
                  </code>
                </li>
                <li>
                  Ensure CORS is configured for{" "}
                  <code className="bg-gray-200 px-1 rounded">
                    http://localhost:3000
                  </code>
                </li>
                <li>Add some products to your Medusa admin</li>
                <li>Refresh this page to see live data</li>
              </ol>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Mock products for demo purposes
function getMockProducts(): Product[] {
  return [
    {
      id: "mock-1",
      title: "Premium Quality Product",
      description:
        "A high-quality product that represents the SKLM standard of excellence.",
      thumbnail: "/placeholder-product.jpg",
      images: [{ url: "/placeholder-product.jpg" }],
      variants: [
        {
          id: "variant-1",
          title: "Default",
          prices: [{ amount: 9999, currency_code: "USD" }],
        },
      ],
      tags: [{ value: "Premium" }, { value: "Featured" }],
      collection: { title: "Featured Collection" },
    },
    {
      id: "mock-2",
      title: "Popular Item",
      description:
        "One of our most popular products, loved by customers worldwide.",
      thumbnail: "/placeholder-product.jpg",
      images: [{ url: "/placeholder-product.jpg" }],
      variants: [
        {
          id: "variant-2",
          title: "Default",
          prices: [{ amount: 7999, currency_code: "USD" }],
        },
      ],
      tags: [{ value: "Popular" }, { value: "Best Seller" }],
      collection: { title: "Popular Collection" },
    },
    {
      id: "mock-3",
      title: "New Arrival",
      description:
        "Fresh from our latest collection, representing innovation and quality.",
      thumbnail: "/placeholder-product.jpg",
      images: [{ url: "/placeholder-product.jpg" }],
      variants: [
        {
          id: "variant-3",
          title: "Default",
          prices: [{ amount: 12999, currency_code: "USD" }],
        },
      ],
      tags: [{ value: "New" }, { value: "Innovation" }],
      collection: { title: "New Arrivals" },
    },
    {
      id: "mock-4",
      title: "Essential Product",
      description:
        "An essential item that every customer should have in their collection.",
      thumbnail: "/placeholder-product.jpg",
      images: [{ url: "/placeholder-product.jpg" }],
      variants: [
        {
          id: "variant-4",
          title: "Default",
          prices: [{ amount: 5999, currency_code: "USD" }],
        },
      ],
      tags: [{ value: "Essential" }, { value: "Everyday" }],
      collection: { title: "Essentials" },
    },
  ];
}

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/contexts/ToastContext";
import {
  Product,
  formatPrice,
  getProductImage,
  getProductPrice,
} from "@/lib/medusa";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { showToast } = useToast();
  const price = getProductPrice(product);
  const imageUrl = getProductImage(product);
  const productSlug = product.title.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="group relative bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
      <Link href={`/products/${productSlug}`}>
        <div className="aspect-square overflow-hidden rounded-t-lg bg-gray-100">
          <Image
            src={imageUrl}
            alt={product.title}
            width={400}
            height={400}
            className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-200"
            onError={(e) => {
              // Fallback to placeholder if image fails to load
              const target = e.target as HTMLImageElement;
              target.src = "/placeholder-product.jpg";
            }}
          />
        </div>

        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
            {product.title}
          </h3>

          {product.description && (
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">
              {product.description}
            </p>
          )}

          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              {price ? (
                <span className="text-xl font-bold text-gray-900">
                  {formatPrice(price.amount, price.currency)}
                </span>
              ) : (
                <span className="text-lg text-gray-500">Price on request</span>
              )}

              {product.collection && (
                <span className="text-xs text-gray-500 mt-1">
                  {product.collection.title}
                </span>
              )}
            </div>

            <button
              onClick={(e) => {
                e.preventDefault();
                // Use first variant by default if not chosen
                const defaultVariantId = product.variants[0]?.id;
                if (!defaultVariantId) {
                  showToast("No variants available for this product.", "error");
                  return;
                }
                const ok = addItem(product, defaultVariantId, 1);
                if (ok) {
                  showToast(`${product.title} added to cart`, "success");
                } else {
                  showToast(
                    "Unable to add item. Check currency or variant.",
                    "error"
                  );
                }
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded-md transition-colors duration-200"
            >
              Add to Cart
            </button>
          </div>

          {product.tags && product.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1">
              {product.tags.slice(0, 3).map((tag, index) => (
                <span
                  key={index}
                  className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full"
                >
                  {tag.value}
                </span>
              ))}
              {product.tags.length > 3 && (
                <span className="inline-block text-gray-400 text-xs px-2 py-1">
                  +{product.tags.length - 3} more
                </span>
              )}
            </div>
          )}
        </div>
      </Link>
    </div>
  );
}

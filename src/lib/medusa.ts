// Medusa API client configuration
const MEDUSA_BASE_URL =
  process.env.NEXT_PUBLIC_MEDUSA_URL || "http://localhost:9000";

interface Product {
  id: string;
  title: string;
  description: string | null;
  thumbnail: string | null;
  images: Array<{ url: string }>;
  variants: Array<{
    id: string;
    title: string;
    prices: Array<{
      amount: number;
      currency_code: string;
    }>;
  }>;
  tags: Array<{ value: string }>;
  collection?: {
    title: string;
  };
}

interface ProductsResponse {
  products: Product[];
  count: number;
  offset: number;
  limit: number;
}

class MedusaClient {
  private baseUrl: string;

  constructor(baseUrl: string = MEDUSA_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  // Generic fetch method
  private async fetchAPI(endpoint: string, options: RequestInit = {}) {
    const url = `${this.baseUrl}${endpoint}`;

    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(
        `Medusa API error: ${response.status} ${response.statusText}`
      );
    }

    return response.json();
  }

  // Get all products
  async getProducts(
    params: {
      offset?: number;
      limit?: number;
      region_id?: string;
    } = {}
  ): Promise<ProductsResponse> {
    const searchParams = new URLSearchParams();

    if (params.offset) searchParams.set("offset", params.offset.toString());
    if (params.limit) searchParams.set("limit", params.limit.toString());
    if (params.region_id) searchParams.set("region_id", params.region_id);

    const query = searchParams.toString();
    const endpoint = `/store/products${query ? `?${query}` : ""}`;

    return this.fetchAPI(endpoint);
  }

  // Get single product by ID
  async getProduct(id: string): Promise<{ product: Product }> {
    return this.fetchAPI(`/store/products/${id}`);
  }

  // Get product by handle/slug
  async getProductByHandle(handle: string): Promise<{ product: Product }> {
    const products = await this.getProducts();
    const product = products.products.find(
      (p) => p.title.toLowerCase().replace(/\s+/g, "-") === handle
    );

    if (!product) {
      throw new Error(`Product not found: ${handle}`);
    }

    return { product };
  }

  // Get regions (for pricing)
  async getRegions(): Promise<{
    regions: Array<{ id: string; name: string; currency_code: string }>;
  }> {
    return this.fetchAPI("/store/regions");
  }

  // Health check - test if Medusa backend is available
  async healthCheck(): Promise<boolean> {
    try {
      await this.fetchAPI("/health");
      return true;
    } catch (error) {
      console.warn("Medusa backend not available:", error);
      return false;
    }
  }
}

// Create and export a singleton instance
export const medusaClient = new MedusaClient();

// Export types for use in components
export type { Product, ProductsResponse };

// Helper function to format price
export function formatPrice(
  amount: number,
  currencyCode: string = "USD"
): string {
  const price = amount / 100; // Medusa stores prices in cents
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode.toUpperCase(),
  }).format(price);
}

// Helper function to get main product image
export function getProductImage(product: Product): string {
  if (product.thumbnail) return product.thumbnail;
  if (product.images && product.images.length > 0) return product.images[0].url;
  return "/placeholder-product.jpg"; // We'll create this placeholder
}

// Helper function to get product price
export function getProductPrice(
  product: Product
): { amount: number; currency: string } | null {
  if (!product.variants || product.variants.length === 0) return null;

  const firstVariant = product.variants[0];
  if (!firstVariant.prices || firstVariant.prices.length === 0) return null;

  const price = firstVariant.prices[0];
  return {
    amount: price.amount,
    currency: price.currency_code,
  };
}

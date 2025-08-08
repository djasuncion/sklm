import { NextRequest, NextResponse } from "next/server";

// Helper to get Medusa base URL (prefer server MEDUSA_URL, fallback to public)
function getMedusaUrl() {
  return (
    process.env.MEDUSA_URL ||
    process.env.NEXT_PUBLIC_MEDUSA_URL ||
    "http://localhost:9000"
  );
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      customer,
      shipping,
      items,
      currency,
      region_id,
      note,
    }: {
      customer: { email: string; name?: string; phone?: string };
      shipping?: {
        address_1?: string;
        address_2?: string;
        city?: string;
        postal_code?: string;
        country_code?: string; // ISO 2 (e.g., "us")
      } | null;
      items: Array<{ variant_id: string; quantity: number }>;
      currency?: string;
      region_id?: string;
      note?: string;
    } = body;

    // Basic validation
    if (!customer?.email || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "Missing email or items" },
        { status: 400 }
      );
    }

    // Try Medusa admin draft order if we have creds
    const adminToken = process.env.MEDUSA_ADMIN_TOKEN;
    const medusaUrl = getMedusaUrl();
    const effectiveRegion = region_id || process.env.MEDUSA_REGION_ID;

    if (adminToken && effectiveRegion) {
      try {
        const payload = {
          email: customer.email,
          items: items.map((i) => ({
            variant_id: i.variant_id,
            quantity: i.quantity,
          })),
          region_id: effectiveRegion,
          shipping_address: shipping ?? undefined,
          no_notification_order: false,
          metadata: {
            source: "sklm-frontend",
            customer_name: customer.name || "",
            customer_phone: customer.phone || "",
            currency: (currency || "USD").toUpperCase(),
            note: note || "",
          },
        };

        const res = await fetch(`${medusaUrl}/admin/draft-orders`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${adminToken}`,
          },
          body: JSON.stringify(payload),
        });

        if (res.ok) {
          const data = await res.json();
          return NextResponse.json({
            id: data?.draft_order?.id || data?.id || "unknown",
            status: "created",
            fallback: false,
          });
        }
        // Fall through to local stub on non-OK
      } catch {
        // Fall through to local stub
      }
    }

    // Local fallback: generate a pseudo order id
    const localId = `local-${Date.now().toString(36)}${Math.random()
      .toString(36)
      .slice(2, 8)}`;
    return NextResponse.json({
      id: localId,
      status: "received",
      fallback: true,
    });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

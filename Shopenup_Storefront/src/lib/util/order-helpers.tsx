import type { ReactNode } from "react";
import type { OrderAddress } from "@/lib/shopenup/orders-client";

export function formatOrderAddress(
  address?: OrderAddress | null
): ReactNode {
  if (!address) {
    return "Not provided";
  }

  const lines = [
    [address.first_name, address.last_name].filter(Boolean).join(" "),
    address.company,
    address.address_1,
    address.address_2,
    [address.city, address.province, address.postal_code].filter(Boolean).join(", "),
    address.country_code?.toUpperCase(),
    address.phone ? `Phone: ${address.phone}` : "",
  ].filter(Boolean);

  return lines.map((line, index) => (
    <span key={`${line}-${index}`}>
      {line}
      {index < lines.length - 1 ? <br /> : null}
    </span>
  ));
}

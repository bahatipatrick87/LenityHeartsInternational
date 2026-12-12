import QRCode from "qrcode";
import { cn } from "@/lib/utils";

/**
 * Server-rendered QR code (inline SVG, no client JavaScript).
 * Keeps a 2-module white quiet zone so phone cameras can lock on, even at small sizes.
 */
export async function QrCode({ value, label, className }: { value: string; label: string; className?: string }) {
  const svg = await QRCode.toString(value, {
    type: "svg",
    margin: 2,
    errorCorrectionLevel: "M",
    color: { dark: "#0f2c55", light: "#ffffff" },
  });
  return (
    <div
      role="img"
      aria-label={label}
      className={cn("rounded-xl bg-white [&_svg]:block [&_svg]:h-auto [&_svg]:w-full", className)}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

import { OG_SIZE, ogImage } from "@/lib/og";

export const alt = "Truss pricing: Free, Pro, Business and Enterprise.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Pricing");
}

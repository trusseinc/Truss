import { OG_SIZE, ogImage } from "@/lib/og";

export const alt = "Truss guides for contractors.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Guides for contractors");
}

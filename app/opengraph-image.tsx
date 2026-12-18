import { OG_SIZE, ogImage } from "@/lib/og";

export const alt = "Truss: sign contracts and get paid, all in one place.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Sign contracts and get paid, all in one place.");
}

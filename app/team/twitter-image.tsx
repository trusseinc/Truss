import { OG_SIZE, ogImage } from "@/lib/og";

export const alt = "The Truss team.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Our team");
}

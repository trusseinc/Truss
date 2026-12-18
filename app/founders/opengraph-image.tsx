import { OG_SIZE, ogImage } from "@/lib/og";

export const alt = "Truss founders: built by people who run construction jobs.";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Built by people who run construction jobs");
}

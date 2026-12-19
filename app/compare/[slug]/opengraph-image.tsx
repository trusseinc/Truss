import { contentRoute, OG_ALT } from "@/lib/content/route";
import { OG_SIZE } from "@/lib/og";

const route = contentRoute("/compare");

export const alt = OG_ALT;
export const size = OG_SIZE;
export const contentType = "image/png";
export const generateStaticParams = route.generateStaticParams;
export default route.Image;

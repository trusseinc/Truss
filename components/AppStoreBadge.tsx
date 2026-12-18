import { APP_STORE_URL } from "@/lib/links";

/**
 * Apple's official "Download on the App Store" badge (black, US, from developer.apple.com), unaltered.
 * Hidden everywhere while NEXT_PUBLIC_APP_STORE_URL is empty.
 */
export function AppStoreBadge({ height = 48 }: { height?: number }) {
  if (!APP_STORE_URL) return null;
  const width = Math.round((height * 119.66407) / 40);
  return (
    <a href={APP_STORE_URL} className="inline-flex shrink-0 rounded-control" aria-label="Download Truss on the App Store">
      {/* eslint-disable-next-line @next/next/no-img-element -- Apple's badge must be shown as supplied */}
      <img src="/app-store-badge.svg" alt="" width={width} height={height} />
    </a>
  );
}

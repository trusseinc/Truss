import Image from "next/image";
import type { CSSProperties } from "react";

export const SCREENS = {
  home: {
    src: "/brand/screens/home.png",
    alt: "The Truss iPhone app's Home screen: earnings of $7,525 for the month with a rising chart, $1,550 outstanding, and assigned tasks such as a change order that needs to be signed.",
  },
  job: {
    src: "/brand/screens/job.png",
    alt: "A job in the Truss iPhone app: Driveway Sealcoat, a $1,735 job total, what has been billed and paid, a Request payment button, and the job's completed estimate and contract and its invoice.",
  },
  addFields: {
    src: "/brand/screens/add-fields.png",
    alt: "Adding fields in the Truss iPhone app: a document with a client's Sign and Date signed fields placed, and buttons to add a signature, initials, date, text box, name or checkbox.",
  },
  changeOrder: {
    src: "/brand/screens/change-order.png",
    alt: "A change order in the Truss iPhone app: it amends job JOB-0009, adds $425.00 for extra sealant and shows the new total of $2,160.00.",
  },
} as const;

export type ScreenName = keyof typeof SCREENS;

/** The status bar's signal, Wi-Fi and battery, drawn small in the screen's ink. */
function StatusIcons() {
  return (
    <svg viewBox="0 0 68 12" className="h-[2.9cqw] w-auto" aria-hidden="true">
      <g fill="#111318">
        <rect x="0" y="8" width="3" height="4" rx="0.8" />
        <rect x="4.5" y="6" width="3" height="6" rx="0.8" />
        <rect x="9" y="3.5" width="3" height="8.5" rx="0.8" />
        <rect x="13.5" y="1" width="3" height="11" rx="0.8" />
        <path d="M30 3.2a10.5 10.5 0 0 1 7.4 3l1.3-1.3A12.4 12.4 0 0 0 30 1.3a12.4 12.4 0 0 0-8.7 3.6l1.3 1.3a10.5 10.5 0 0 1 7.4-3Zm0 3.6a6.8 6.8 0 0 1 4.8 2l1.3-1.3A8.7 8.7 0 0 0 30 4.9a8.7 8.7 0 0 0-6.1 2.5l1.3 1.3a6.8 6.8 0 0 1 4.8-1.9Zm0 3.6a3.2 3.2 0 0 0-2.2.9L30 13.5l2.2-2.2a3.2 3.2 0 0 0-2.2-.9Z" />
        <rect x="45" y="1.5" width="19" height="9" rx="2.6" fill="none" stroke="#111318" strokeOpacity="0.4" strokeWidth="1" />
        <rect x="46.6" y="3.1" width="15.8" height="5.8" rx="1.4" />
        <path d="M65.6 4.6v2.8a1.5 1.5 0 0 0 0-2.8Z" fillOpacity="0.45" />
      </g>
    </svg>
  );
}

/**
 * A realistic iPhone drawn in CSS (no logo), holding a real screen of the app cut from the App Store
 * screenshots. `screenProps` mark the screen for its scroll parallax.
 */
export function Phone({
  screen,
  className = "",
  style,
  priority = false,
  sizes,
  screenData = false,
}: {
  screen: ScreenName;
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
  /** The phone's rendered width, for picking the image size. */
  sizes: string;
  /** Marks the screen so it scrolls a little inside the phone (data-panel-screen). */
  screenData?: boolean;
}) {
  const { src, alt } = SCREENS[screen];
  return (
    <div className={`phone ${className}`} style={style}>
      {/* Side buttons: action and volume on the left, side button on the right. */}
      <span aria-hidden="true" className="phone-button -left-[0.7cqw] top-[19%] h-[6%]" />
      <span aria-hidden="true" className="phone-button -left-[0.7cqw] top-[28%] h-[10%]" />
      <span aria-hidden="true" className="phone-button -left-[0.7cqw] top-[40%] h-[10%]" />
      <span aria-hidden="true" className="phone-button -right-[0.7cqw] top-[31%] h-[15%]" />
      <div className="phone-body">
        <div className="phone-screen">
          <div className="absolute inset-0" {...(screenData ? { "data-panel-screen": "" } : {})}>
            <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover object-top" />
          </div>
          <div className="phone-status" aria-hidden="true">
            <span className="tabular-nums">9:41</span>
            <StatusIcons />
          </div>
          <span className="phone-island" aria-hidden="true" />
          <span className="phone-home" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

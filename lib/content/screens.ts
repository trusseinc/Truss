import { SCREENS } from "@/components/Phone";
import type { Screenshot, WebScreen } from "./types";

/** The web app's real screenshots (public/screens), shown in a browser frame. */
export const WEB_SCREENS: Record<WebScreen, { src: string; width: number; height: number; alt: string }> = {
  "web-home": {
    src: "/screens/home.png",
    width: 2560,
    height: 1600,
    alt: "The Truss web app's Home screen: earnings of $7,525 for the last 30 days with a rising chart, $1,550 outstanding, nothing overdue, a document waiting for signature and recent activity, with jobs and clients in the sidebar and the Ask Truss panel.",
  },
  "web-job": {
    src: "/screens/job.png",
    width: 2360,
    height: 1480,
    alt: "A job in the Truss web app: Kitchen remodel with a $48,500 job total, $20,000 billed to date, $15,000 paid net of refunds and $28,500 remaining to bill, its contract waiting for signature, and a Request payment button.",
  },
  "web-invoice": {
    src: "/screens/invoice.png",
    width: 2360,
    height: 1345,
    alt: "An invoice in the Truss web app: INV-0001 for $5,000, marked overdue, issued Dec 1 and due Dec 15, with its items, activity and a Mark as paid button.",
  },
  "web-recipients": {
    src: "/screens/recipients.png",
    width: 2200,
    height: 1180,
    alt: "A contract waiting for signature in the Truss web app: the client is signer 1 and needs to sign, with options to text the signing link to a phone number or copy the link.",
  },
};

export function isWebScreen(screen: Screenshot): screen is WebScreen {
  return screen.startsWith("web-");
}

/** The alt text for any screenshot. */
export function screenAlt(screen: Screenshot): string {
  return isWebScreen(screen) ? WEB_SCREENS[screen].alt : SCREENS[screen].alt;
}

/** What each screenshot shows, for writers choosing one (not rendered). */
export const SCREEN_GUIDE: Record<Screenshot, string> = {
  home: "iPhone Home: earnings chart, outstanding and overdue totals, assigned tasks (a change order to sign).",
  job: "iPhone job: Driveway Sealcoat, job total, billed to date, paid net of refunds, remaining to bill, Request payment, the completed estimate and contract, an invoice.",
  addFields: "iPhone placing fields on a PDF: Sign and Date signed fields for a client, buttons for signature, initials, date, text box, name, checkbox.",
  changeOrder: "iPhone change order: amends JOB-0009, adds $425.00 for extra sealant, new total $2,160.00.",
  "web-home": "Web app Home: $7,525 earnings chart, $1,550 outstanding, 0 overdue, 1 waiting for signature, recent activity, jobs and clients sidebar, Ask Truss panel.",
  "web-job": "Web app job: Kitchen remodel, $48,500 job total, billed to date, paid net of refunds, remaining to bill, contract waiting for others, Request payment.",
  "web-invoice": "Web app invoice: INV-0001, $5,000 amount due, overdue, issued Dec 1 due Dec 15, items, activity, Mark as paid.",
  "web-recipients": "Web app contract recipients: signer 1 needs to sign, text the signing link to a phone number, copy link.",
};

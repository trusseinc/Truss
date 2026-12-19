import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/for/flooring",
  kind: "trade",
  title: "Flooring Estimate and Invoice App | Truss",
  description:
    "A flooring estimate app and invoice app for per-room jobs: signed room-by-room prices, change orders for subfloor repairs, and card or bank payments.",
  navLabel: "Flooring",
  blurb: "Per-room estimates the client signs, change orders for subfloor surprises, and invoices for the material deposit and the balance.",
  eyebrow: "For flooring installers",
  h1: "A flooring estimate and invoice app for room-by-room jobs",
  intro:
    "Send a per-room flooring estimate for signature, put subfloor repairs found at tear-out on a signed change order, and bill the material deposit and the balance from one job.",
  hero: {
    screen: "web-job",
    caption: "A job in the Truss web app: a $48,500 job total with billed to date, paid net of refunds and $28,500 remaining to bill, a contract waiting for signature, and a Request payment button.",
  },
  steps: [
    {
      title: "Price it room by room",
      text: "Write your estimate with a price for each room, save it as a PDF, and upload it. The total becomes the job total.",
    },
    {
      title: "Get it signed",
      text: "Place initials beside the room list and a signature at the end. You sign first, then the client signs from a link.",
    },
    {
      title: "Bill the material deposit",
      text: "Request 50% or a typed amount before you order flooring, with your invoice PDF attached.",
    },
    {
      title: "Handle surprises in writing",
      text: "Subfloor repairs and room changes go on change orders the client signs before you continue.",
    },
  ],
  sections: [
    {
      heading: "Per-room flooring estimates the client can check",
      blocks: [
        {
          type: "p",
          text: "Pricing flooring by room makes later changes simple to price. If the client drops a bedroom or adds a closet, the number is already on the page. Truss does not measure rooms or build estimates, so you keep your own measuring and pricing method and upload the result as a PDF.",
        },
        {
          type: "table",
          caption: "A hypothetical luxury vinyl plank estimate, priced by room",
          head: ["Room", "Price"],
          rows: [
            ["Living room", "$2,900"],
            ["Hallway", "$950"],
            ["Bedroom 1", "$1,800"],
            ["Bedroom 2", "$1,800"],
            ["Job total", "$7,450"],
          ],
        },
        {
          type: "p",
          text: "Upload it as an estimate and enter $7,450 as the job total. For the client's fields, an **initials** field next to the room list confirms which rooms are included, and a **text** field can capture a choice they haven't made yet, such as the transition strip color. End with **signature** and **date signed**. The [estimates and contracts](/estimates-and-contracts) page explains how estimates and contracts sit on a job.",
        },
      ],
    },
    {
      heading: "Subfloor surprises after tear-out",
      blocks: [
        {
          type: "p",
          text: "The most common flooring change order is one nobody could see when you quoted: soft or water-stained subfloor under the old carpet, a high spot that needs grinding, or old tile that won't come up cleanly. Stop, price the repair, and get it signed before you lay new floor over it.",
        },
        {
          type: "p",
          text: "Photos help the client understand what they are paying for. On iPhone, you can photograph your written change order and the damaged area, pick the photos, and Truss turns them into one PDF. Upload it as a change order with the amount as added work, and send it. Or, on a job with a signed contract, use **Propose change order** and describe the repair in the form.",
        },
        {
          type: "p",
          text: "Say three sheets of bathroom subfloor need replacing before Bedroom 2 can be done. A change order for +$540, with a one-day schedule change, goes to the client. Once they sign, the job total becomes $7,990. If they decline, they can give a reason, and Truss emails it to you. Change orders are on Pro and Business; read [how to write a change order](/guides/how-to-write-a-change-order) for what to include.",
        },
      ],
    },
    {
      heading: "Material overage, attic stock and leftover boxes",
      blocks: [
        {
          type: "p",
          text: "Every flooring order includes extra for cuts and waste, and your estimate should already account for it. A few situations come up after the estimate is signed, and Truss handles each on the job.",
        },
        {
          type: "list",
          items: [
            "**The client wants extra boxes to keep for future repairs.** That is added work: send a change order for the boxes, say +$210, and they sign before you order.",
            "**The client decides to skip a room.** Send a credit change order, for example -$1,800 for Bedroom 1. Once signed, it lowers the job total, though never below $0.",
            "**The client already paid for the dropped room.** After the credit change order is signed, **Apply change order** lets you credit the amount on the next invoice or refund the difference.",
          ],
        },
      ],
    },
    {
      heading: "Flooring invoice app: material deposit, then the balance",
      blocks: [
        {
          type: "p",
          text: "Flooring is usually ordered before the install date, so it makes sense to bill for material up front. In Truss you do that with an ordinary invoice: on the job, tap **Request payment**, choose 50% of the job total or type the material cost, attach your invoice PDF and send it. On the $7,450 job, 50% is $3,725.",
        },
        {
          type: "p",
          text: "After install, choose **Remaining**. With the subfloor change order signed, that is $7,990 minus $3,725, or $4,265. The client pays the invoice's balance by card or bank from the link, or you mark it paid by check, Zelle or another method. See [invoicing](/invoicing) for how invoices are sent.",
        },
        {
          type: "p",
          text: "If a job ends up billed for more than its total, for example after a room is dropped, the job page shows the **Overbilled** amount. You can then refund part of a paid invoice, back to the client's card or bank, or record a refund you made another way.",
        },
      ],
    },
    {
      heading: "What flooring installers pay for Truss",
      blocks: [
        {
          type: "p",
          text: "Free covers 1 user and 3 signed documents a month, with unlimited invoices, but no change orders. Since subfloor and room changes are routine in flooring, you will likely want Pro at $19.99 a month or Business at $49.99 a month, each with a 14-day free trial. Card and bank payments carry a 1% Truss fee plus Stripe's processing fee, paid by you, not the client. See [pricing](/pricing).",
        },
      ],
    },
  ],
  faq: [
    {
      q: "How should I bill for subfloor repair I couldn't see when I quoted?",
      a: "As a change order the client signs before you lay the new floor. State what you found, the price and any extra days. In Truss it is added to the job total only once signed.",
    },
    {
      q: "Can I attach photos of the damaged subfloor to a change order?",
      a: "Yes. On iPhone, pick photos of your change order page and the damage, up to 30, and Truss combines them into one PDF that you upload as the change order with its amount.",
    },
    {
      q: "Can the client approve some rooms and not others?",
      a: "An estimate sets one job total, so it is clearest to send it with only the rooms the client wants. If they drop or add a room after signing, send a change order using that room's price.",
    },
    {
      q: "Is there a flooring estimate template in Truss?",
      a: "No. Truss has no estimate templates or room calculator. You upload the estimate you already make, and Truss handles signatures, invoices and payments.",
    },
    {
      q: "How do I refund a client if a room is cancelled after they paid?",
      a: "Send a credit change order to lower the job total, then either issue a credit toward the next invoice or refund the difference. Card and bank refunds go back through Stripe; Truss's 1% fee and Stripe's fee are not returned on refunds.",
    },
    {
      q: "What is the best flooring estimate app?",
      a: "Look for room-by-room pricing you control, client signatures from a link, change orders for subfloor work, and invoices tied to the same job. Truss covers the signing, change orders and invoicing, but it does not measure rooms or calculate material, so you still price the job yourself.",
    },
  ],
  related: ["/change-orders", "/estimates-and-contracts", "/invoicing", "/guides/how-to-write-a-change-order", "/payments"],
  updated: "2026-12-19",
  ogLine: "Flooring estimates and invoices",
};

export default page;

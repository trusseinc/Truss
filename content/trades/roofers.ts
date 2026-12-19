import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/for/roofers",
  kind: "trade",
  title: "Roofing Estimate, Contract and Invoice App | Truss",
  description:
    "A roofing estimate, contract and invoice app: get the homeowner's e-signature on the driveway, send change orders for bad decking, and bill by invoice.",
  navLabel: "Roofers",
  blurb: "Estimates signed on the driveway, change orders for what the tear-off uncovers, and invoices paid by card or bank.",
  eyebrow: "For roofers",
  h1: "A roofing estimate, contract and invoice app for the driveway and the office",
  intro:
    "Send the roofing estimate or contract while you are still at the house, get a signed change order when the tear-off turns up bad decking, and send the invoice with a link the homeowner can pay by card or bank.",
  hero: {
    screen: "changeOrder",
    caption: "A change order in the Truss iPhone app: it amends job JOB-0009, adds $425.00 and shows the new total of $2,160.00.",
  },
  steps: [
    {
      title: "Scan or upload your estimate",
      text: "Photograph a paper estimate with the iPhone scanner or upload the PDF, then enter the total for the job.",
    },
    {
      title: "Sign and text the link",
      text: "Sign it yourself, then text the signing link to the homeowner from your own phone while you are standing there.",
    },
    {
      title: "Change orders after tear-off",
      text: "If the decking is bad, send a change order for the extra sheets and the homeowner signs it on their phone.",
    },
    {
      title: "Invoice and get paid",
      text: "Bill the material deposit and the balance from the job. The homeowner pays from the link by card or bank.",
    },
  ],
  sections: [
    {
      heading: "A roofing contract app for signing on the driveway",
      blocks: [
        {
          type: "p",
          text: "Some roofing jobs are agreed in person, with the homeowner standing next to the truck. Truss lets you close that conversation with a signature. On iPhone, scan your paper estimate or contract with the camera, or pick the PDF from Files. Truss can suggest where the signature, date, initials and name fields go, even on a scanned page, and you check each one.",
        },
        {
          type: "p",
          text: "You sign first with your saved signature, then send. Truss emails the homeowner a private link, and you can also text it to them from your own phone through Messages. They open it on their phone, confirm a 6-digit code from their email, and sign by drawing, typing or uploading a signature. When they finish, both of you get the signed PDF with its certificate of completion. The [iPhone app](/iphone-app) page has more on working from the field.",
        },
        {
          type: "p",
          text: "If the homeowner wants their spouse to sign too, add a second signer. They are emailed once the first homeowner has signed.",
        },
      ],
    },
    {
      heading: "Rotten decking found during tear-off: the change order",
      blocks: [
        {
          type: "p",
          text: "You often can't see the decking until the old shingles are off. A clear way to handle it is to put a per-sheet price for replacement decking in your contract, then send a change order for the actual count once you find it. The homeowner signs before the new decking goes down, and nobody argues about it at the final invoice.",
        },
        {
          type: "p",
          text: "Say your contract is for a $14,200 tear-off and re-roof, with replacement decking priced at $95 a sheet. The crew finds 12 rotten sheets. From the job you tap Propose change order, write \"Replace 12 sheets of rotted roof decking at $95 per sheet,\" and enter a $1,140 increase. Truss shows the new total of $15,340 before you send it.",
        },
        {
          type: "p",
          text: "The homeowner signs it on their phone, from the ground or from work. The job total changes to $15,340 only once the change order is signed. If a storm pushes the job back, the same form takes a schedule change with no price change, such as a new start date, so the delay is on paper too. Change orders are on Pro and Business; read [how to write a change order](/guides/how-to-write-a-change-order) for wording tips.",
        },
      ],
    },
    {
      heading: "A roofing invoice app for the material deposit and the balance",
      blocks: [
        {
          type: "p",
          text: "One simple way to bill a roof is in two parts: a deposit before materials are ordered and the balance when the roof is done. In Truss each part is an invoice billed against the job total.",
        },
        {
          type: "table",
          caption: "Billing the hypothetical $14,200 roof with one decking change order",
          head: ["Invoice", "How you set it", "Amount"],
          rows: [
            ["Material deposit, before tear-off", "Request payment, 50% of $14,200", "$7,100.00"],
            ["Decking change order signed", "Job total becomes $15,340", "none"],
            ["Final invoice, roof complete", "Request payment, Remaining balance", "$8,240.00"],
          ],
        },
        {
          type: "p",
          text: "Each invoice is your own PDF with an amount due, a due date and a memo. Truss emails it with the PDF and a Pay with bank or card button, and you can text the pay link from your phone as you pack up. A card payment usually shows on the job as soon as it goes through; a bank payment shows Processing for several business days first. The [payments](/payments) page explains fees and payouts.",
        },
      ],
    },
    {
      heading: "Roofing jobs with an insurance claim",
      blocks: [
        {
          type: "p",
          text: "Truss has no insurance features. It does not file claims, talk to adjusters or carriers, or split a payment between an insurer and a homeowner. What it does is keep the paperwork you and the homeowner agree on, and bill the amounts you set.",
        },
        {
          type: "p",
          text: "If there are extra documents on a job, upload them to the job as Other documents, and send them for signature if they need one. If a check arrives from someone other than the homeowner, record it on the invoice as a check payment. Questions about claims belong with the homeowner and their insurance company.",
        },
      ],
    },
    {
      heading: "Roofing estimate app: what Truss does and does not do",
      blocks: [
        {
          type: "p",
          text: "Truss is where your estimate gets signed and tracked, not where it gets priced. It does not measure roofs, read aerial images, price materials or build estimate line items. You make the estimate the way you do now and upload it.",
        },
        {
          type: "list",
          items: [
            "**One live estimate per job.** If the homeowner declines, you see their reason in an email and can upload a new one.",
            "**The estimate sets the job total** when you upload it with an amount.",
            "**The contract is a separate upload.** Truss does not turn an estimate into a contract or an invoice.",
            "**Sales reps can send estimates.** On Pro or Business, teammates upload and send documents; only the owner creates invoices and records payments.",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: "Can a homeowner sign a roofing contract on their phone?",
      a: "Yes. They open the link you text or Truss emails, confirm a code sent to their email, and sign in the browser. They don't need an account or an app.",
    },
    {
      q: "How do I charge for rotten decking found during tear-off?",
      a: "Send a change order for the sheets you replace, ideally at a per-sheet price set in your contract. Once the homeowner signs it, Truss adds it to the job total and your final invoice includes it.",
    },
    {
      q: "Does Truss work with insurance companies?",
      a: "No. Truss does not file claims or communicate with insurers or adjusters. It handles your documents, signatures, invoices and payments.",
    },
    {
      q: "Can Truss measure a roof or build my roofing estimate?",
      a: "No. Truss has no measurement or estimating tools. You upload the estimate you already make, and Truss gets it signed and tracks it on the job.",
    },
    {
      q: "Can I collect a material deposit before the tear-off?",
      a: "Yes. Request payment from the job for a percentage or a set amount, attach your invoice PDF, and send it. The homeowner can pay by card or bank from the link.",
    },
    {
      q: "How do I put a weather delay on paper?",
      a: "Send a change order with a schedule change and no price change, such as a new start date. It is signed the same way as any change order and leaves the job total as it was.",
    },
  ],
  related: [
    "/change-orders",
    "/iphone-app",
    "/estimates-and-contracts",
    "/guides/how-to-write-a-change-order",
    "/payments",
  ],
  updated: "2026-12-19",
  ogLine: "Roofing contracts signed on the driveway",
};

export default page;

import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/for/general-contractors",
  kind: "trade",
  title: "General Contractor Software: Contracts and Billing | Truss",
  description:
    "General contractor software for construction contract signing with several signers, change orders across a project, and progress billing to a job total.",
  navLabel: "General contractors",
  blurb: "Contracts signed by every owner, change orders that update the job total, and progress billing against it.",
  eyebrow: "For general contractors",
  h1: "General contractor software for signed contracts, change orders and progress draws",
  intro:
    "Get a construction contract signed by both owners and anyone else who needs to sign, keep every change order tied to the job total, and bill the project in draws against that total.",
  hero: {
    screen: "web-recipients",
    caption: "A contract waiting for signature in the Truss web app, with the client as the next signer and options to text or copy their signing link.",
  },
  steps: [
    {
      title: "Set up the project as a job",
      text: "Add the owners as the client, enter the contract amount as the job total, and upload the contract PDF.",
    },
    {
      title: "Add every signer in order",
      text: "You sign first. Then add each owner and any additional signer, such as the owner's architect, in the order they should sign.",
    },
    {
      title: "Run changes through change orders",
      text: "Each signed change order adds to or takes off the job total, and the job's activity log records it.",
    },
    {
      title: "Bill draws against the total",
      text: "Request payment by percentage, a typed amount or the remaining balance, and track billed, paid and remaining on the job.",
    },
  ],
  sections: [
    {
      heading: "Construction contract signing with more than one signer",
      blocks: [
        {
          type: "p",
          text: "Residential projects often have more than one person on the owner's side. Say you are building a $186,000 addition for a married couple, and they want their architect to sign the contract too. In Truss you add all three as signers after yourself, in the order you choose.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**You** sign first, with your saved signature, when you send.",
            "**The first owner** is emailed a private link, confirms a 6-digit code sent to their email, and signs.",
            "**The second owner** is emailed only once the first has signed.",
            "**The architect** is emailed last. When they sign, Truss seals the PDF and emails the signed copy to all four of you.",
          ],
        },
        {
          type: "p",
          text: "Each signer gets their own fields, so the architect's signature never lands on the owners' lines. You can put initials on every page for each signer with one tap, and add a text box or checkbox where your contract needs one. Who signs your contract is between you and your clients; Truss just collects the signatures in order. The [e-signature](/e-signature) page covers the audit trail and certificate.",
        },
      ],
    },
    {
      heading: "Tracking change orders across a long project",
      blocks: [
        {
          type: "p",
          text: "On a project that runs for months, change orders pile up. Truss numbers each one after the job, for example JOB-0031-CO1, CO2 and so on, and adds it to the job total only when every signer has signed it. A declined change order never touches the total.",
        },
        {
          type: "table",
          caption: "A hypothetical $186,000 addition and three change orders",
          head: ["Change order", "Reason", "Change", "Job total after signing"],
          rows: [
            ["None", "Signed contract", "none", "$186,000"],
            ["CO1", "Owners upgrade to larger windows", "+$4,800", "$190,800"],
            ["CO2", "Second bathroom exhaust fan vented through the roof", "+$1,350", "$192,150"],
            ["CO3", "Owners buy their own light fixtures", "-$1,500", "$190,650"],
          ],
        },
        {
          type: "p",
          text: "You can write a change order two ways. Propose change order opens a short form: what changes, the price increase or decrease, an optional schedule change such as a new completion date, and notes. Or upload your own change order PDF with its amount as added work or a credit. Both go through the same signing flow as the contract. Change orders are on Pro and Business. See [how to write a change order](/guides/how-to-write-a-change-order) for what to put in one.",
        },
        {
          type: "screenshot",
          screen: "changeOrder",
          caption: "A change order in the Truss iPhone app amending JOB-0009: $425.00 added for extra sealant, for a new total of $2,160.00.",
        },
      ],
    },
    {
      heading: "Progress billing against the job total",
      blocks: [
        {
          type: "p",
          text: "Each draw is an invoice billed against the job. Request payment fills the amount from 10%, 25% or 50% of the current job total, or from everything left to bill. You can also type any amount, which suits draws tied to milestones like framing or drywall.",
        },
        {
          type: "p",
          text: "The job keeps a running ledger: Job total, Billed to date, Paid net of refunds, Refunded, Remaining to bill, Credits outstanding and, if you ever bill more than the total, Overbilled. On the addition above, a 10% draw at signing is $18,600. Once the three change orders are signed, 25% of the new $190,650 total is $47,662.50.",
        },
        {
          type: "note",
          title: "What Truss does not track",
          text: "Truss has no retainage and no lien waivers. If your contract holds back a percentage or calls for waivers with each draw, handle those outside Truss and bill the amounts you agreed.",
        },
      ],
    },
    {
      heading: "A construction invoicing app built on your own draw requests",
      blocks: [
        {
          type: "p",
          text: "Your draw request stays your document. You upload the PDF, enter the amount due, pick a due date (Truss suggests 14 days out) and add a memo such as Draw 3, framing complete. Truss emails it with the PDF attached and a Pay with bank or card button, and marks it Overdue on its own once the due date passes.",
        },
        {
          type: "p",
          text: "When a change order is signed after you have already billed, Truss asks how to apply it: add it to a draft invoice, bill the difference on the next one, void and reissue an invoice, or issue a credit or refund the difference when the change takes money off. More detail is on the [invoicing](/invoicing) page.",
        },
      ],
    },
    {
      heading: "Large draws: card versus bank payments",
      blocks: [
        {
          type: "p",
          text: "On big invoices the payment method matters. Truss charges you 1% on card and bank payments, and Stripe charges its own fee on top. Using Stripe's standard US pricing as of December 2026, here is what you keep from the $18,600 draw.",
        },
        {
          type: "table",
          caption: "Fees on an $18,600 draw",
          head: ["Paid by", "Stripe fee", "Truss fee (1%)", "You keep"],
          rows: [
            ["Card (2.9% + 30¢)", "$539.70", "$186.00", "$17,874.30"],
            ["US bank account (0.8%, capped at $5)", "$5.00", "$186.00", "$18,409.00"],
            ["Check, marked as paid", "$0", "$0", "$18,600.00"],
          ],
        },
        {
          type: "p",
          text: "Bank payments take several business days to clear and show Processing until then. The owner pays the invoice balance in full online, so if a draw is split between sources, send separate invoices or record the check portion as a manual payment.",
        },
      ],
    },
    {
      heading: "General contractor software for the office and the field",
      blocks: [
        {
          type: "p",
          text: "A superintendent or project manager can join your company on Pro (up to 5 users) or Business (up to 100). Teammates can create jobs, upload and send documents, sign, and propose change orders. Billing stays with the owner: only the owner creates invoices, records payments, issues credits and refunds. Read more about [teams in Truss](/team).",
        },
        {
          type: "p",
          text: "The office can work in the web app at a desk while the field uses the iPhone app. It is one account, so a change order sent from a jobsite shows up on the office screen.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Can both homeowners sign the same construction contract?",
      a: "Yes. Add each owner as a signer in the order you want. Each gets their own link and email code, and the second is emailed once the first has signed.",
    },
    {
      q: "Can the architect sign before the homeowners?",
      a: "Yes, if you put the architect first in the signer list. You always sign first, and everyone else follows the order you set.",
    },
    {
      q: "What happens to the job total when an owner declines a change order?",
      a: "Nothing. A change order only changes the job total once everyone has signed it. A declined one never counts, and you get an email with the reason if they gave one.",
    },
    {
      q: "Does Truss handle retainage or lien waivers?",
      a: "No. Truss bills the amounts you set and has no retainage or lien waiver features. Track those with your own process.",
    },
    {
      q: "Can my project manager send change orders without access to billing?",
      a: "Yes. A teammate can propose, upload and send change orders. Creating invoices, recording payments, credits and refunds are for the owner only.",
    },
    {
      q: "Can an owner pay part of a draw online?",
      a: "Not by choosing an amount. The online payment charges the invoice's remaining balance. If part arrives by check, mark that part as paid first, and the pay link then charges what is left.",
    },
  ],
  related: [
    "/change-orders",
    "/guides/deposits-and-progress-billing",
    "/guides/how-to-write-a-change-order",
    "/invoicing",
    "/team",
    "/e-signature",
  ],
  updated: "2026-12-19",
  ogLine: "Contracts, change orders and draws",
};

export default page;

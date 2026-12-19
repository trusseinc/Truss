import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/for/plumbers",
  kind: "trade",
  title: "Plumbing Invoice and Estimate App | Truss",
  description:
    "A plumbing invoice and estimate app for service calls and repipes: text a pay link for card or bank, record cash and checks, and get estimates e-signed.",
  navLabel: "Plumbers",
  blurb: "Invoice a service call before you leave, record cash and checks, and get repipe estimates and contracts signed.",
  eyebrow: "For plumbers",
  h1: "A plumbing invoice and estimate app for service calls and repipes",
  intro:
    "Invoice a service call on the spot and text the customer a link they can pay by card or bank. For bigger work like a repipe, get the estimate and contract signed and bill it in stages.",
  hero: {
    screen: "web-invoice",
    caption: "An invoice in the Truss web app: INV-0001 for $5,000, issued Dec 1, due Dec 15 and marked overdue, with its activity and a Mark as paid button.",
  },
  steps: [
    {
      title: "Scan or upload the invoice",
      text: "Snap your paper invoice with the iPhone scanner or upload a PDF. Enter the amount due.",
    },
    {
      title: "Text the pay link",
      text: "Send it from your own phone to the customer standing in the kitchen. Truss can email it too.",
    },
    {
      title: "Customer pays by card or bank",
      text: "They open the link, see the invoice, and pay. The invoice updates in Truss when the payment goes through.",
    },
    {
      title: "Or record cash and checks",
      text: "Mark the invoice as paid by cash, check, Zelle or another way, with no Truss fee.",
    },
  ],
  sections: [
    {
      heading: "Service calls: a plumbing invoice paid before you leave",
      blocks: [
        {
          type: "p",
          text: "Most service calls don't need a contract. You fix the problem, write up the work, and want to be paid before the next call. In Truss you can send a **standalone invoice**: just a client and an amount, with no job to set up first.",
        },
        {
          type: "p",
          text: "Say you replace a garbage disposal for $465. Write the invoice on your usual form, scan it with the iPhone camera (it becomes a PDF), enter $465 and send. Choose Text and Truss opens Messages on your phone with the customer's number and a message that includes the pay link. The customer opens it, sees your invoice with your logo, and taps Pay with bank or card.",
        },
        {
          type: "table",
          caption: "What you keep from a $465 service call, using Stripe's standard US pricing as of December 2026",
          head: ["Paid by", "Stripe fee", "Truss fee (1%)", "You keep"],
          rows: [
            ["Card (2.9% + 30¢)", "$13.79", "$4.65", "$446.56"],
            ["US bank account (0.8%, capped at $5)", "$3.72", "$4.65", "$456.63"],
            ["Cash or check, marked as paid", "$0", "$0", "$465.00"],
          ],
        },
        {
          type: "p",
          text: "Card payments update the invoice in Truss as soon as they go through. Bank payments show Processing for several business days while they clear. Stripe, not Truss, decides when money reaches your bank: US payouts usually arrive 2 business days after a payment becomes available, and the first payout typically takes 7 to 14 days. More on the [payments](/payments) page.",
        },
      ],
    },
    {
      heading: "Cash, checks and Zelle: recording payments yourself",
      blocks: [
        {
          type: "p",
          text: "Some customers would still rather hand over a check or cash. Mark as paid lets you record Cash, Check, Zelle, Venmo, Cash App, Apple Cash, PayPal or Other against the invoice. Cash asks who received it, which helps when a tech collects at the door. A payment you record can be partial, and the invoice keeps the rest as due.",
        },
        {
          type: "p",
          text: "For any payment you record, you can upload a receipt, a photo or PDF, and Truss emails it to the customer. Until you do, Home lists an Upload receipt task for that invoice. On the pay page, customers also see your Venmo, Cash App and Zelle handles and can tell you they paid another way; you confirm or dismiss it in the app.",
        },
      ],
    },
    {
      heading: "Repipes and bigger jobs: estimate, contract and progress billing",
      blocks: [
        {
          type: "p",
          text: "A whole-house repipe is a different kind of job. There is an estimate to approve, a contract to sign, walls to open and often a surprise inside them. Set it up as a job in Truss so every document and invoice lands in one place.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Estimate:** upload your $11,800 repipe estimate and enter the total. It becomes the job total, and the customer signs it from a link.",
            "**Contract:** upload the contract and send it. You sign first, then the customer.",
            "**Start of work:** Request payment, 50%, invoices $5,900.",
            "**The surprise:** behind the laundry wall the cast-iron drain is cracked. Send a change order for +$1,350. Once signed, the job total is $13,150.",
            "**Completion:** Request payment, Remaining balance, invoices $7,250.",
          ],
        },
        {
          type: "p",
          text: "Change orders are on Pro and Business. The customer signs them the same way as the contract, and the job's ledger shows billed, paid and remaining to bill throughout. The [estimates and contracts](/estimates-and-contracts) page covers the documents in more detail.",
        },
      ],
    },
    {
      heading: "A plumbing estimate app for approvals on site",
      blocks: [
        {
          type: "p",
          text: "When a customer wants a water heater replaced or a sewer line repaired, you can send the estimate before you leave. They sign on their phone after confirming a code from their email. If they say no, they can decline and give a reason, and you get an email with it.",
        },
        {
          type: "p",
          text: "Truss does not price the job for you. There are no parts catalogs or flat-rate price books; you bring your own estimate as a PDF. What Truss adds is the signature, the audit trail and a place to keep the estimate with the job.",
        },
      ],
    },
    {
      heading: "Refunds and credits after a callback",
      blocks: [
        {
          type: "p",
          text: "If you return a part or come back to fix something at no charge, you may owe the customer money. Refund a paid invoice in full or in part. A card or bank refund goes back to the customer's card or bank through Stripe; a cash or check refund is recorded with how you returned it. The customer gets a refund email either way. The 1% Truss fee and Stripe's fee on the original payment are not refunded.",
        },
        {
          type: "p",
          text: "On a job with more billing ahead, issue a credit instead. It comes off the next invoice for that job as a negative line.",
        },
      ],
    },
    {
      heading: "Who can send invoices in a plumbing company",
      blocks: [
        {
          type: "p",
          text: "Truss keeps money in the owner's hands. On Pro or Business, teammates can create jobs and clients, upload and send estimates, contracts and change orders, and sign them. Only the owner can create and send invoices, mark them paid, refund and issue credits. If your techs collect payment in the field, plan for the owner to send the invoice or record the payment. See the [team](/team) page.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Can a customer pay a plumber by card on the spot?",
      a: "Yes. Text them the invoice's pay link and they pay by card or bank on their own phone. The invoice updates in Truss when the payment goes through.",
    },
    {
      q: "Can I invoice a service call without setting up a job?",
      a: "Yes. A standalone invoice needs only a client, an amount, a due date and the invoice PDF.",
    },
    {
      q: "Can I write the invoice inside Truss?",
      a: "No. Truss has no line-item invoice builder. Upload a PDF or scan your paper invoice with the iPhone camera, then enter the amount due.",
    },
    {
      q: "Is there a fee when a customer pays cash?",
      a: "No. The 1% Truss fee applies only to card and bank payments through the pay link. Cash, checks and other payments you mark as paid carry no fee.",
    },
    {
      q: "Can my service techs send invoices from their phones?",
      a: "No. Only the owner can create invoices and record payments. Techs who are teammates can send estimates, contracts and change orders.",
    },
    {
      q: "Does Truss send reminders for unpaid plumbing invoices?",
      a: "No. Truss marks an invoice Overdue after its due date, and you can resend the email or text the link again whenever you choose.",
    },
  ],
  related: [
    "/invoicing",
    "/payments",
    "/guides/how-to-get-paid-faster-as-a-contractor",
    "/estimates-and-contracts",
    "/iphone-app",
  ],
  updated: "2026-12-19",
  ogLine: "Plumbing invoices paid on the spot",
};

export default page;

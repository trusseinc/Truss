import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/for/hvac",
  kind: "trade",
  title: "HVAC Invoicing, Estimate and Contract App | Truss",
  description:
    "An HVAC invoicing, estimate and contract app: options on the estimate, a signed install contract, an equipment deposit, and card or bank payment links.",
  navLabel: "HVAC",
  blurb: "Estimates with options, signed install contracts, equipment deposits by invoice, and repair calls billed on the spot.",
  eyebrow: "For HVAC contractors",
  h1: "An HVAC invoicing, estimate and contract app for replacements and repairs",
  intro:
    "Send a system replacement estimate with options the homeowner can choose from, get the install contract signed, bill the equipment deposit and the balance, and invoice repair calls before you leave.",
  hero: {
    screen: "job",
    caption: "A job in the Truss iPhone app: its job total, what has been billed and paid, a Request payment button, and the job's completed estimate, contract and invoice.",
  },
  steps: [
    {
      title: "Send the estimate with options",
      text: "Upload your estimate PDF with each system option and a checkbox beside each one for the homeowner to tick.",
    },
    {
      title: "Sign the install contract",
      text: "Set the job total to the chosen option, upload the contract and send it. You sign first, then the homeowner.",
    },
    {
      title: "Bill the equipment deposit",
      text: "Request payment from the job for a share of the total before you order the equipment.",
    },
    {
      title: "Bill the balance at completion",
      text: "Request the remaining balance, including any signed change orders, and take card, bank, cash or check.",
    },
  ],
  sections: [
    {
      heading: "HVAC estimates with options the homeowner can pick",
      blocks: [
        {
          type: "p",
          text: "Replacement quotes often show more than one system: a standard unit, a higher-efficiency one, maybe a heat pump. Truss doesn't build that estimate, but it can get a clear answer on it. Upload your estimate PDF and place a **checkbox** field next to each option, plus the homeowner's signature and date. The homeowner ticks the one they want and signs on their phone.",
        },
        {
          type: "p",
          text: "Truss sets the job total from the amount you enter, not from what is ticked on the PDF. When the signed estimate comes back, set the job total to the option the homeowner chose before you send the contract. Every change to the total is logged in the job's activity.",
        },
        {
          type: "p",
          text: "Estimates are numbered after the job, for example JOB-0040-EST, and each job keeps one live estimate. If the homeowner declines, you get an email with any reason they gave, and you can send a revised one.",
        },
      ],
    },
    {
      heading: "HVAC contract app: signing the install agreement",
      blocks: [
        {
          type: "p",
          text: "The install contract is its own upload. Truss needs a job total before it will attach a contract, which keeps the contract and the billing in step. Place the fields, sign first with your saved signature, and Truss emails the homeowner a private link. On iPhone you can also text the link from your own phone.",
        },
        {
          type: "p",
          text: "The homeowner confirms a 6-digit code sent to their email, agrees to sign electronically and signs. Everyone gets the sealed PDF with a certificate of completion. The process is intended to satisfy the ESIGN Act and UETA; our guide on [whether an electronic signature is legally binding](/guides/is-an-electronic-signature-legally-binding) has the background.",
        },
      ],
    },
    {
      heading: "System replacements: the equipment deposit and the balance",
      blocks: [
        {
          type: "p",
          text: "Equipment is a large part of a replacement, so you may want to bill a share of the job before you order it. Say the homeowner picks a $13,900 furnace and air conditioner replacement. Truss has no deposit setting: you request the deposit with an invoice.",
        },
        {
          type: "table",
          caption: "A hypothetical $13,900 system replacement",
          head: ["Event", "Effect", "Invoice"],
          rows: [
            ["Contract signed", "Job total $13,900", "none"],
            ["Equipment deposit", "Request payment, 50%", "$6,950.00"],
            ["Change order: replace the leaking line set", "Job total $14,750", "none"],
            ["Change order: homeowner adds a smart thermostat", "Job total $15,070", "none"],
            ["Install complete", "Request payment, Remaining balance", "$8,120.00"],
          ],
        },
        {
          type: "p",
          text: "The line set change order ($850) and the thermostat ($320) count only once the homeowner signs each one. You can write a change order from the job with Propose change order, or upload your own PDF marked as added work or a credit. Change orders are on Pro and Business. Read more on the [change orders](/change-orders) page.",
        },
        {
          type: "note",
          title: "Truss does not offer financing",
          text: "There is no financing or payment plan in Truss. Homeowners pay each invoice in full online by card or bank, or you record payments they make another way. If you split a balance, send separate invoices.",
        },
      ],
    },
    {
      heading: "What a card payment costs on a replacement balance",
      blocks: [
        {
          type: "p",
          text: "Large HVAC invoices make the payment method worth a look. You pay Truss 1% on card and bank payments, plus Stripe's processing fee; the homeowner pays the invoice amount. Here is the $8,120 final invoice, using Stripe's standard US pricing as of December 2026.",
        },
        {
          type: "table",
          caption: "Fees on an $8,120 balance",
          head: ["Paid by", "Stripe fee", "Truss fee (1%)", "You keep"],
          rows: [
            ["Card (2.9% + 30¢)", "$235.78", "$81.20", "$7,803.02"],
            ["US bank account (0.8%, capped at $5)", "$5.00", "$81.20", "$8,033.80"],
            ["Check, marked as paid", "$0", "$0", "$8,120.00"],
          ],
        },
        {
          type: "p",
          text: "Bank payments take several business days to clear and show Processing until they do. Stripe sets your payout schedule. The [payments](/payments) page explains how money reaches you.",
        },
      ],
    },
    {
      heading: "HVAC invoicing for repair calls in the busy season",
      blocks: [
        {
          type: "p",
          text: "When the first heat wave or cold snap hits, repair calls stack up and paperwork slips. For a repair, skip the job and send a standalone invoice: a client, an amount, a due date and your invoice PDF, scanned from paper if that is how you write them. Text the pay link before you pull out of the driveway.",
        },
        {
          type: "p",
          text: "At the end of a long day, the Home screen shows what still needs doing: draft invoices with no PDF yet, payments a customer says they made, and receipts you haven't sent. The earnings card shows what you earned over the last week, month, three months, year to date or all time, compared with the period before, net of refunds.",
        },
      ],
    },
    {
      heading: "Maintenance agreements and what Truss leaves out",
      blocks: [
        {
          type: "p",
          text: "If you sell maintenance agreements, you can have the agreement signed in Truss like any other document. Truss will not bill it on a schedule: there are no recurring invoices, no saved cards and no autopay. Send each visit's invoice yourself, or bill the agreement up front as one invoice.",
        },
        {
          type: "p",
          text: "Truss also has no dispatching, scheduling or equipment tracking. It covers estimates, contracts, change orders, invoices and payments, on iPhone and in the [web app](/web-app).",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Does Truss offer financing for HVAC customers?",
      a: "No. Truss has no financing or payment plans. Customers pay invoices by card or US bank account online, or another way you record yourself.",
    },
    {
      q: "Can a homeowner choose between system options on the estimate?",
      a: "Yes. Put a checkbox field beside each option on your estimate PDF. The homeowner ticks one and signs, and you set the job total to that option.",
    },
    {
      q: "How do I take an equipment deposit on an HVAC replacement?",
      a: "Send an invoice from the job with Request payment, using a percentage like 50% or a typed amount. The homeowner can pay it by card or bank from the link.",
    },
    {
      q: "Can I bill maintenance agreements automatically?",
      a: "No. Truss has no recurring invoices or autopay. You can get the agreement signed, then send each invoice yourself.",
    },
    {
      q: "Can my techs see jobs without handling the money?",
      a: "On Pro or Business, teammates see the job and can upload, send and sign documents and change orders. Only the owner can create invoices, record payments, issue credits and refund.",
    },
    {
      q: "Does Truss schedule or dispatch HVAC technicians?",
      a: "No. Truss has no scheduling, dispatch or equipment tracking. It handles the estimate, contract, change orders, invoices and payments for each job.",
    },
  ],
  related: [
    "/invoicing",
    "/estimates-and-contracts",
    "/change-orders",
    "/payments",
    "/guides/is-an-electronic-signature-legally-binding",
    "/web-app",
  ],
  updated: "2026-12-19",
  ogLine: "HVAC estimates, installs and invoices",
};

export default page;

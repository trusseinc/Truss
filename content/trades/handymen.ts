import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/for/handymen",
  kind: "trade",
  title: "Handyman Invoice and Estimate App | Truss",
  description:
    "A handyman invoice app for lots of small jobs: one-page estimates signed on the spot, card or bank payment links, and Venmo, Zelle or cash recorded.",
  navLabel: "Handymen",
  blurb: "Quick one-page estimates, invoices sent from the driveway, and every Venmo, Zelle or cash payment recorded in one place.",
  eyebrow: "For handymen",
  h1: "A handyman invoice app for a day full of small jobs",
  intro:
    "Get a one-page estimate signed before you start, send the invoice before you pack up, and let the customer pay by card or bank, or record the Venmo, Zelle or cash they hand you. It all runs from your iPhone or a browser.",
  hero: {
    screen: "home",
    caption: "The Truss iPhone Home screen: an earnings chart, outstanding and overdue totals, and assigned tasks, including a change order to sign.",
  },
  steps: [
    {
      title: "Snap the estimate",
      text: "Scan your handwritten one-page estimate with the iPhone camera, or upload a PDF, and enter the price.",
    },
    {
      title: "Sign it on the spot",
      text: "Sign first, then the customer signs on their own phone from the link Truss emails them.",
    },
    {
      title: "Invoice from the driveway",
      text: "Upload the invoice PDF, send it, and text the payment link from your phone before you leave.",
    },
    {
      title: "Record every payment",
      text: "Card and bank payments land on the invoice by themselves. Mark Venmo, Zelle, Cash App or cash as paid.",
    },
  ],
  sections: [
    {
      heading: "Built for a day of four or five small jobs",
      blocks: [
        {
          type: "p",
          text: "A handyman's day looks nothing like a builder's. Instead of one big project, you might hang a door, fix a leaking faucet, patch drywall and assemble a shed kit, each for a different customer. The paperwork for each is small, but it adds up, and unpaid $200 jobs are easy to lose track of.",
        },
        {
          type: "p",
          text: "In Truss every job gets its own page with the customer, the estimate, the invoice and the payments. Repeat customers stay in your client list, so the next job takes a few taps. Home shows what is outstanding and overdue, and a list of tasks such as an invoice that still needs sending or a payment to confirm. Search covers jobs, documents, invoices and clients.",
        },
      ],
    },
    {
      heading: "Handyman estimate app: a one-page quote signed on the spot",
      blocks: [
        {
          type: "p",
          text: "Truss does not write estimates for you, and for a handyman that is usually fine. Your estimate might be a single page from a carbon pad or a note typed on your phone and saved as a PDF. Scan it or upload it as an estimate, type the price, and Truss sets it as the job total.",
        },
        {
          type: "p",
          text: "You can place a signature and date field in seconds, or skip the fields entirely: if you send a document without any, Truss adds a signature page at the end. The customer gets an email, confirms a 6-digit code, and signs on their own phone while you unload the truck. No account, no app.",
        },
        {
          type: "p",
          text: "For a fixed-price fix that takes an hour, you may not need an estimate at all. Some handymen only send an estimate when the job is over a certain amount or involves materials they have to buy. Truss works either way: a job can have just an invoice. Read [estimate vs quote vs contract](/guides/estimate-vs-quote-vs-contract) if you are deciding what to send.",
        },
      ],
    },
    {
      heading: "Handyman invoice app: get paid before you leave the driveway",
      blocks: [
        {
          type: "p",
          text: "When the work is done, create the invoice on the job: upload your invoice PDF, enter the amount due and pick a due date (it starts 14 days out). Send it by email, which attaches the PDF and a \"Pay with bank or card\" button, or text the payment link from your own phone with Messages.",
        },
        {
          type: "p",
          text: "The customer opens the link and pays by card or bank on whatever device they have. The invoice updates in the app when they pay. The money then reaches your bank on Stripe's payout schedule: US payouts usually arrive 2 business days after a payment is available, and your first payout typically takes 7 to 14 days. Bank payments take several business days to clear and show \"Processing\" until they do.",
        },
        {
          type: "table",
          caption: "Hypothetical $240 job paid by card (Stripe's standard US pricing as of December 2026)",
          head: ["Line", "Amount"],
          rows: [
            ["Invoice paid by the customer", "$240.00"],
            ["Stripe card fee (2.9% + 30¢)", "-$7.26"],
            ["Truss fee (1%)", "-$2.40"],
            ["What you receive", "$230.34"],
          ],
        },
        {
          type: "p",
          text: "The customer pays the invoice amount and nothing more; the fees come out of your side. On a bank payment, Stripe's fee is 0.8% capped at $5. More on that in [payments](/payments).",
        },
      ],
    },
    {
      heading: "Venmo, Zelle and cash: keep them in the same books",
      blocks: [
        {
          type: "p",
          text: "Plenty of handyman customers pay with Venmo, Zelle or cash. Truss doesn't process those, but it records them, so every job shows paid or unpaid in one place. Tap **Mark as paid** and choose Zelle, Venmo, Cash App, Apple Cash, PayPal, Check, Cash or Other. For cash, Truss asks who received it, which helps if a helper collected it.",
        },
        {
          type: "list",
          items: [
            "Your payment page can list your Venmo, Cash App and Zelle handles under \"Other ways to pay\" while a balance is due.",
            "If a customer pays that way, they can tap \"Already paid another way?\" and tell you. You confirm or dismiss it in the app.",
            "Customers can pay part in cash and the rest online: record the cash first, and the payment link charges what is left.",
            "To give the customer a receipt, upload one (a PDF or photo) and Truss emails it to them.",
          ],
        },
        {
          type: "p",
          text: "Truss takes no fee on payments you record yourself. Its 1% applies only to card and bank payments made through the link.",
        },
      ],
    },
    {
      heading: "When a small job grows",
      blocks: [
        {
          type: "p",
          text: "\"While you're here\" requests are part of handyman work. For a few minutes of extra work, the simplest route is to include it on the invoice you were going to send anyway. For something bigger, such as replacing the rotted sill you found under the door, get the new price agreed before you start.",
        },
        {
          type: "p",
          text: "On Pro and Business you can send a [change order](/change-orders) for the added work, and the customer signs it like the estimate. On Free, change orders are not available, so send a new estimate for the extra work, or start a separate job for it.",
        },
      ],
    },
    {
      heading: "Is the Free plan enough for a handyman?",
      blocks: [
        {
          type: "p",
          text: "It can be. Free includes 1 user and 3 documents sent for signature each month, and invoices never count toward that limit. If you mostly invoice and only send an estimate now and then, Free may cover you. If you send estimates on most jobs, Pro at $19.99 a month removes the limit and adds change orders. See [pricing](/pricing).",
        },
        {
          type: "table",
          caption: "What counts toward the Free plan's 3 documents a month",
          head: ["Action", "Counts?"],
          rows: [
            ["Sending an estimate, contract or other document for signature", "Yes"],
            ["Resending the same document", "No"],
            ["Saving a draft", "No"],
            ["Sending an invoice", "No"],
            ["Voiding a document you already sent", "Still counts"],
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: "Can I invoice a customer from my phone right after the job?",
      a: "Yes. In the iPhone app, upload the invoice PDF, enter the amount and due date, and send it by email or text the payment link from your own phone. The customer can pay before you drive away.",
    },
    {
      q: "Does my customer need an app to pay a handyman invoice?",
      a: "No. They open the link in any browser and pay by card or bank. There is no account to create.",
    },
    {
      q: "Can a customer pay part in cash and part by card?",
      a: "Yes. Mark the cash portion as paid first. When the customer opens the payment link, it charges the remaining balance by card or bank.",
    },
    {
      q: "Does Truss send the text message for me?",
      a: "No. Truss opens a message with the link on your own phone, and you send it. Truss itself only sends email.",
    },
    {
      q: "Can I use Truss on an Android phone?",
      a: "Yes, in a browser. There is no Android app, but the Truss web app runs on any phone or computer with the same account and data as the iPhone app.",
    },
    {
      q: "What is the best handyman invoice app?",
      a: "For handyman work, look for quick invoicing from a phone, payment links for card and bank, a way to record Venmo, Zelle and cash, and a low cost when volume is small. Truss covers those, and its Free plan has unlimited invoices. It does not build invoices from line items, so you upload your own PDF.",
    },
  ],
  related: ["/invoicing", "/payments", "/iphone-app", "/pricing", "/guides/how-to-get-paid-faster-as-a-contractor"],
  updated: "2026-12-19",
  ogLine: "Invoices for handyman work",
};

export default page;

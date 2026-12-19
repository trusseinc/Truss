import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/payments",
  kind: "feature",
  title: "Accept Credit Cards and ACH as a Contractor | Truss",
  description:
    "Accept credit card and ACH payments as a contractor through your own Stripe account. Record cash, check, Zelle and Venmo too. 1% fee plus Stripe fees.",
  navLabel: "Payments",
  blurb: "Take card and bank payments through your own Stripe account, and record cash, check, Zelle and Venmo on the same job.",
  eyebrow: "Payments",
  h1: "Accept credit card and ACH payments from your clients",
  intro:
    "Connect your own Stripe account and your clients pay by card or US bank account from one link. Cash, checks, Zelle and Venmo get recorded on the same invoice, so every payment on a job is in one ledger.",
  hero: {
    screen: "web-job",
    caption: "A Kitchen remodel job in the web app: $48,500 job total, $20,000 billed to date, $15,000 paid net of refunds, $28,500 remaining to bill, and a Request payment button.",
  },
  steps: [
    {
      title: "Connect Stripe",
      text: "Set up your company's Stripe account from inside Truss. Payments land in that account, and Stripe pays them out to your bank.",
    },
    {
      title: "Request payment",
      text: "On a job, choose 10, 25 or 50 percent of the job total, the remaining balance, or a typed amount, and attach the invoice PDF.",
    },
    {
      title: "Your client pays",
      text: "They open the link and pay by card or bank. No account, no app, and they pay the invoice amount and nothing more.",
    },
    {
      title: "Record the rest",
      text: "Mark cash, check, Zelle, Venmo and other payments as paid, and confirm payments your client reports from the pay page.",
    },
  ],
  sections: [
    {
      heading: "How contractors accept credit card and ACH payments with Truss",
      blocks: [
        {
          type: "p",
          text: "Truss takes payments through Stripe. Each company connects one Stripe account, set up inside the app, and payments are charged directly on that account. You get a Stripe Express dashboard for your balance and payouts, and you can see payouts from inside Truss too.",
        },
        {
          type: "p",
          text: "Clients pay from the invoice's pay link with a **credit or debit card** or a **US bank account (ACH)**, on Stripe's checkout page. In the app you can also use Charge card or bank to open Stripe's payment form, for example when a client wants to pay while you are standing in their kitchen.",
        },
        {
          type: "p",
          text: "Card and bank numbers go straight to Stripe. Truss never stores them; it keeps the amount, the status, the payment type and the card brand and last four digits.",
        },
        {
          type: "p",
          text: "If you were looking for Stripe invoicing for contractors, this is how the pieces fit: you upload the invoice in Truss, Truss creates the pay link and the Stripe checkout, and the money goes to your own Stripe account. Read more about sending the invoice itself on the [invoicing page](/invoicing).",
        },
      ],
    },
    {
      heading: "What card and ACH payments cost: 1% plus Stripe's fees",
      blocks: [
        {
          type: "p",
          text: "Every card or bank payment has two fees, and you pay both. Truss keeps **1%** of the payment, on every plan. Stripe charges its own processing fee. Your client pays exactly the invoice amount, and the fees come out of what reaches your Stripe balance.",
        },
        {
          type: "table",
          caption: "Worked example using Stripe's standard US pricing as of December 2026 (card 2.9% + 30¢; ACH 0.8%, capped at $5)",
          head: ["Payment", "Truss fee (1%)", "Stripe fee", "Total fees", "You receive"],
          rows: [
            ["$1,000 by card", "$10.00", "$29.30", "$39.30", "$960.70"],
            ["$1,000 by ACH", "$10.00", "$5.00 (capped)", "$15.00", "$985.00"],
            ["$10,000 by card", "$100.00", "$290.30", "$390.30", "$9,609.70"],
            ["$10,000 by ACH", "$100.00", "$5.00 (capped)", "$105.00", "$9,895.00"],
          ],
        },
        {
          type: "p",
          text: "Because Stripe caps its ACH fee, bank payments cost much less in fees on large invoices, which is worth telling clients who are paying for a big job. Stripe also lists a $4 fee for a failed ACH payment and $15 for a disputed one.",
        },
        {
          type: "note",
          title: "Stripe sets the actual fees",
          text: "Payments run on your own Stripe account, so Stripe's fees are whatever Stripe charges that account. Check the current numbers on [Stripe's pricing page](https://stripe.com/pricing).",
        },
        {
          type: "p",
          text: "Refunds do not return fees. If you refund a client, the 1% Truss fee and Stripe's fee on the original payment are kept. Cash, check, Zelle, Venmo and other payments you record yourself carry no Truss fee at all.",
        },
      ],
    },
    {
      heading: "Request payment: a progress billing app on every job",
      blocks: [
        {
          type: "p",
          text: "Request payment on a job bills against the job total. Pick 10, 25 or 50 percent, the remaining balance, or type an amount, then attach the invoice PDF. Each request becomes an invoice on the job, so you can bill a large project in stages without doing the math by hand.",
        },
        {
          type: "p",
          text: "There is no separate deposit setting. To collect a deposit, send it as the job's first invoice, for example a 25 percent request. For more on staging payments, see [deposits and progress billing](/guides/deposits-and-progress-billing).",
        },
        {
          type: "table",
          caption: "The lines on each job's ledger",
          head: ["Line", "What it tells you"],
          rows: [
            ["Job total", "The agreed price, plus signed change orders"],
            ["Billed to date", "What you have invoiced so far"],
            ["Paid (net of refunds)", "What clients have paid, less what you refunded"],
            ["Refunded", "Money returned to the client"],
            ["Remaining to bill", "The part of the job total you have not invoiced yet"],
            ["Credits outstanding", "Credits waiting to come off the next invoice"],
            ["Overbilled", "Shown when invoices add up to more than the job total"],
          ],
        },
      ],
    },
    {
      heading: "Record cash, check, Zelle and Venmo payments",
      blocks: [
        {
          type: "p",
          text: "Not every client pays online, and Truss doesn't expect them to. Mark an invoice as paid with Zelle, Venmo, Cash App, Apple Cash, PayPal, check, cash or other. For cash, Truss asks who received it. A recorded payment can be partial, and the rest stays due.",
        },
        {
          type: "p",
          text: "Truss doesn't move this money; it goes straight to you as it always has. If you add your Venmo, Cash App or Zelle handles, the pay page lists them under Other ways to pay while a balance is due. A client who paid that way can tell you from the page, you get an email, and you confirm or dismiss the payment in the app.",
        },
        {
          type: "p",
          text: "Truss doesn't write receipts for these payments. Upload your own receipt as a PDF or photo, and Truss emails it to the client. On Pro and Business, your public profile page also lists your ways to get paid.",
        },
      ],
    },
    {
      heading: "When the money reaches your bank",
      blocks: [
        {
          type: "p",
          text: "Stripe decides when payouts happen, not Truss. Stripe's documentation lists 2 business days as the standard payout timing in the US, and says your first payout is typically scheduled 7 to 14 days after your first live payment. Stripe says payouts default to daily where supported, and can be set to weekly, monthly or manual.",
        },
        {
          type: "p",
          text: "Bank payments take several business days to clear, and the invoice shows Processing until they do. Disputes and chargebacks are handled in Stripe and are not shown in the Truss app.",
        },
        {
          type: "screenshot",
          screen: "web-home",
          caption: "Home in the web app: earnings, what is outstanding and overdue, documents waiting for signature, and recent activity.",
        },
        {
          type: "p",
          text: "Truss does not email you when a client pays online. The app updates as the payment comes in, and Home shows your earnings net of refunds over a week, a month, three months, the year to date or all time, compared with the period before.",
        },
      ],
    },
    {
      heading: "How to get paid faster as a contractor: what actually helps",
      blocks: [
        {
          type: "p",
          text: "No app can make a client pay sooner, and Truss doesn't promise to. What helps is removing the reasons a payment waits: an invoice that goes out late, a client who has to write a check, or a link buried in an email.",
        },
        {
          type: "list",
          items: [
            "Send the invoice the day a stage is done, from your phone if you are still on site.",
            "Offer card and bank, and list the Venmo, Cash App or Zelle handles you accept.",
            "Text the pay link from your own phone as well as emailing it.",
            "Check what is overdue on Home and resend. Truss sends no automatic reminders, so this step is yours.",
          ],
        },
        {
          type: "p",
          text: "For more ideas, read [how to get paid faster as a contractor](/guides/how-to-get-paid-faster-as-a-contractor). On a team, payment actions such as marking paid, refunds and credits belong to the company owner.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "How do contractors accept credit cards?",
      a: "Through a payment processor, which charges the card and pays the money out to the contractor's bank account. In Truss you connect your own Stripe account, send an invoice with a pay link, and your client pays by card or bank on Stripe's checkout without creating an account.",
    },
    {
      q: "How fast do I get paid?",
      a: "Stripe sets the timing, not Truss. Stripe lists 2 business days as standard US payout timing, and a first payout typically takes 7 to 14 days after your first live payment. Bank payments also take several business days to clear before that.",
    },
    {
      q: "Who pays the card fees, me or my client?",
      a: "You do. The client pays the invoice amount, and the 1% Truss fee and Stripe's fee are taken from the payment.",
    },
    {
      q: "Is there a fee for cash, check, Zelle or Venmo payments?",
      a: "No. Those payments never pass through Truss, so there is no Truss fee. You record them on the invoice with Mark as paid.",
    },
    {
      q: "Do I get the fees back if I refund a client?",
      a: "No. When you refund a payment, the 1% Truss fee and Stripe's processing fee on it are not returned.",
    },
    {
      q: "Can my client choose how much to pay online?",
      a: "No. An online payment charges the invoice's remaining balance. To take a payment in parts, send separate invoices with Request payment.",
    },
    {
      q: "Does Truss tell me when a client pays?",
      a: "Not by email. The invoice and Home update in the app when a card or bank payment comes in. You do get an email when a client reports paying another way, such as Zelle.",
    },
  ],
  related: [
    "/invoicing",
    "/change-orders",
    "/guides/deposits-and-progress-billing",
    "/guides/how-to-get-paid-faster-as-a-contractor",
    "/guides/contractor-payment-terms-explained",
    "/pricing",
  ],
  updated: "2026-12-19",
  ogLine: "Card and ACH payments for contractors",
};

export default page;

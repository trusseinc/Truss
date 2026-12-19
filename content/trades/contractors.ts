import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/for/contractors",
  kind: "trade",
  title: "Contractor Paperwork App: E-Signature and Invoices | Truss",
  description:
    "A contractor paperwork app for US small businesses: e-signature for estimates and contracts, change orders, invoices and card or bank payment links.",
  navLabel: "Contractors",
  blurb: "One app for the estimate, the signed contract, the change orders, the invoices and the payments on every job.",
  eyebrow: "For contractors",
  h1: "E-signature, invoices and job management for contractors",
  intro:
    "Truss keeps a job's paperwork in one place: the estimate your client approves, the contract they sign, every change order, and the invoices they pay by card or bank. It works on iPhone and in any web browser.",
  hero: {
    screen: "home",
    caption: "The Truss iPhone app's Home screen: the month's earnings, what is outstanding, and tasks such as a change order waiting to be signed.",
  },
  steps: [
    {
      title: "Open a job for the client",
      text: "Add the client and the job. Truss numbers it, for example JOB-0014, and files everything for that work under it.",
    },
    {
      title: "Send your estimate or contract to sign",
      text: "Upload the PDF you already use, place the signature fields, sign it yourself, and Truss emails your client a private signing link.",
    },
    {
      title: "Bill against the job total",
      text: "Tap Request payment, pick 10%, 25%, 50% or the remaining balance, attach your invoice PDF and send it.",
    },
    {
      title: "Record how you got paid",
      text: "Card and bank payments through the pay link post on their own. Cash, check, Zelle and the rest you mark as paid.",
    },
  ],
  sections: [
    {
      heading: "A job management app for contractors that starts with the paper you already have",
      blocks: [
        {
          type: "p",
          text: "Most small contractors already have their paperwork: an estimate form, a contract a lawyer looked over once, an invoice layout they like. Truss does not ask you to rebuild any of it. You upload those PDFs, and Truss handles the signing, the billing and the record keeping around them.",
        },
        {
          type: "p",
          text: "Everything hangs off a **job**. A job has a client, a job total, an estimate card, a contract card, its change orders, its invoices, any credits, other documents and an activity log. Its status moves on its own as the paperwork does: Draft, Estimating, Contracted, In progress, then Complete or Cancelled.",
        },
        {
          type: "list",
          items: [
            "**Add files your way:** scan paper with the iPhone camera, pick up to 30 photos that become one PDF, or choose a file. In the [web app](/web-app) you can drag a PDF onto the page. Files can be up to 25 MB.",
            "**Find things later:** Home search covers jobs, documents, invoices and clients, and shows what is waiting for you and what is waiting for others.",
            "**Know what to do next:** the Home screen lists tasks such as a document you need to sign, a payment a client says they made, or a draft invoice with no PDF yet.",
          ],
        },
      ],
    },
    {
      heading: "Electronic signature for contractors: estimate, contract, change order",
      blocks: [
        {
          type: "p",
          text: "A typical job has three signatures in it. The client approves the estimate, signs the contract before work starts, and signs a change order whenever the scope moves. Truss handles all three the same way, and each signed copy stays on the job.",
        },
        {
          type: "p",
          text: "You place the fields (signature, initials, date signed, name, text box or checkbox), then you sign first with your saved signature. Your client gets an email with a private link, confirms a 6-digit code sent to their email, agrees to sign electronically and signs on their phone or computer. They don't need an account or an app.",
        },
        {
          type: "p",
          text: "When everyone has signed, Truss seals the PDF, attaches a certificate of completion with the audit trail, and emails the signed copy to every signer. The audit trail records the time, IP address and browser for each event. The whole flow is intended to satisfy the federal ESIGN Act and state UETA laws. Read more on the [e-signature](/e-signature) page.",
        },
      ],
    },
    {
      heading: "Billing a job from deposit to final payment",
      blocks: [
        {
          type: "p",
          text: "Truss bills against the job total, so you always see what is billed, what is paid and what is left. Say you sign a $14,500 job. You can request a deposit, a mid-job payment and the balance, and add a change order in between.",
        },
        {
          type: "table",
          caption: "A hypothetical $14,500 job billed in three invoices with one change order",
          head: ["Step", "What you tap", "Invoice amount", "Job total after"],
          rows: [
            ["Deposit at signing", "Request payment, 25%", "$3,625.00", "$14,500.00"],
            ["Client adds work, change order signed", "Change order for +$1,200", "none", "$15,700.00"],
            ["Mid-job payment", "Request payment, 50%", "$7,850.00", "$15,700.00"],
            ["Final payment", "Request payment, Remaining balance", "$4,225.00", "$15,700.00"],
          ],
        },
        {
          type: "p",
          text: "The percentages always use the current job total, which includes every signed change order. In the example, 50% is taken from $15,700, and the remaining balance is what is left after the first two invoices. Truss does not have a separate deposit setting: a deposit is simply the first invoice. Our [guide to deposits and progress billing](/guides/deposits-and-progress-billing) goes further.",
        },
        {
          type: "p",
          text: "Each invoice is a PDF you upload, with an amount due, a due date (14 days out unless you pick another) and an optional memo. Truss emails it with the PDF attached and a Pay with bank or card button. You can also text the pay link from your own phone.",
        },
      ],
    },
    {
      heading: "Getting paid: card, bank, cash and check",
      blocks: [
        {
          type: "p",
          text: "Clients can pay online by card or US bank account through Stripe. The money goes to your own Stripe account, and Stripe sets the payout schedule. Truss takes a 1% fee on card and bank payments, paid by you, on top of Stripe's processing fees. Your client pays the invoice amount and nothing more.",
        },
        {
          type: "table",
          caption: "What you keep from the $3,625 deposit invoice above, using Stripe's standard US pricing as of December 2026",
          head: ["Paid by", "Stripe fee", "Truss fee (1%)", "You keep"],
          rows: [
            ["Card (2.9% + 30¢)", "$105.43", "$36.25", "$3,483.32"],
            ["Bank (0.8%, capped at $5)", "$5.00", "$36.25", "$3,583.75"],
            ["Check or cash, marked as paid", "$0", "$0", "$3,625.00"],
          ],
        },
        {
          type: "p",
          text: "Stripe's prices are on [stripe.com/pricing](https://stripe.com/pricing). Bank payments take several business days to clear and show as Processing until they do. For cash, check, Zelle, Venmo, Cash App, Apple Cash or PayPal, you mark the invoice as paid and no Truss fee applies.",
        },
      ],
    },
    {
      heading: "E-signature for small business: what Truss does not do",
      blocks: [
        {
          type: "p",
          text: "It helps to know the limits before you sign up. Truss is built around signing and billing, and it leaves several things to other tools.",
        },
        {
          type: "list",
          items: [
            "**No templates or document builder.** You upload your own PDFs. The one exception is the change order form, which writes a change order for you.",
            "**No line-item invoice builder.** Invoices are your PDF plus an amount and a due date.",
            "**No automatic reminders.** You resend an email or text the link again when you choose.",
            "**No accounting sync, no expense tracking, no payroll.** The trusspayroll.com address is just the domain name. Truss does not run payroll.",
            "**No Android or iPad app.** On Android, or any computer, use the web app in a browser. It is the same account and the same data as the iPhone app.",
          ],
        },
      ],
    },
    {
      heading: "Plans for a one-person shop or a crew",
      blocks: [
        {
          type: "p",
          text: "Free covers 1 user and 3 documents sent for signature a month. Invoices never count toward that limit, so you can bill as much as you like. Pro is $19.99 a month for up to 5 users and Business is $49.99 a month for up to 100, both with unlimited documents, [change orders](/change-orders) and teammates. Extra users are $9.99 a month each, and Pro and Business start with a 14-day free trial.",
        },
        {
          type: "p",
          text: "Paying yearly costs $215.89 for Pro or $539.89 for Business. The full breakdown is on the [pricing](/pricing) page.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "What is the best app for contractors to send contracts and invoices?",
      a: "Look for one that lets clients sign without an account, keeps an audit trail, bills against a job total, and takes card and bank payments. Truss does those things and keeps each job's documents and invoices together. It does not offer templates, reminders or accounting sync, so weigh what your business needs.",
    },
    {
      q: "Do I need a separate app for signatures and invoices?",
      a: "Not with Truss. The same job holds the signed estimate, contract and change orders and the invoices billed against them, and payments update the job's figures.",
    },
    {
      q: "Can my clients pay by credit card?",
      a: "Yes. Every invoice has a pay link where the client pays by card or US bank account through Stripe. You pay Stripe's fees plus Truss's 1%, and the client pays the invoice amount.",
    },
    {
      q: "Does Truss work on Android phones?",
      a: "There is no Android app. Android users sign in to the web app at app.trusspayroll.com in their browser, and clients can sign and pay on any phone.",
    },
    {
      q: "Does Truss do payroll?",
      a: "No. Despite the trusspayroll.com address, Truss handles contracts, e-signatures, invoices and payments, not payroll.",
    },
    {
      q: "Can someone in my office use Truss with me?",
      a: "Yes, on Pro or Business. Teammates can create and send documents, change orders and jobs. Only the owner can create invoices, record payments, refund or issue credits.",
    },
  ],
  related: [
    "/e-signature",
    "/invoicing",
    "/payments",
    "/change-orders",
    "/guides/how-to-invoice-as-a-contractor",
    "/pricing",
  ],
  updated: "2026-12-19",
  ogLine: "Sign, bill and get paid on every job",
};

export default page;

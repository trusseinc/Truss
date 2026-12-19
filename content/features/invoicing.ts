import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/invoicing",
  kind: "feature",
  title: "Invoicing App for Contractors | Truss",
  description:
    "An invoicing app for contractors: upload your invoice PDF, set the amount and due date, and email or text a pay link. Clients pay by card or bank.",
  navLabel: "Invoicing",
  blurb: "Send your own invoice PDF with a pay link, track what is overdue, and record every payment on the job.",
  eyebrow: "Invoicing",
  h1: "An invoicing app for contractors who already have an invoice",
  intro:
    "Upload the invoice PDF you already make, add the amount, due date and a memo, and send it from your phone or computer. Your client opens one link and pays by card or bank, and the invoice is filed on the job.",
  hero: {
    screen: "web-invoice",
    caption: "Invoice INV-0001 for $5,000 in the Truss web app, issued Dec 1, due Dec 15 and marked overdue, with its activity and a Mark as paid button.",
  },
  steps: [
    {
      title: "Start from the job",
      text: "Tap Request payment and choose 10, 25 or 50 percent of the job total, the remaining balance, or an amount you type.",
    },
    {
      title: "Attach your invoice PDF",
      text: "Upload the invoice you made in your own format, then set the due date (14 days out unless you change it) and an optional memo.",
    },
    {
      title: "Send the pay link",
      text: "Truss emails the PDF with a Pay with bank or card button. You can also text the link from your own phone or copy it.",
    },
    {
      title: "Watch it get paid",
      text: "Card and bank payments update the invoice in the app. Cash, check, Zelle and other payments you mark as paid yourself.",
    },
  ],
  sections: [
    {
      heading: "An invoicing app for contractors that works with your own invoices",
      blocks: [
        {
          type: "p",
          text: "Truss invoices are PDFs you upload, not invoices you build line by line. You keep making invoices the way you do now, in a word processor, a spreadsheet template or on letterhead, and Truss adds what turns a PDF into a bill a client can pay: an amount due, a due date, a memo and a private pay link.",
        },
        {
          type: "p",
          text: "There is no line-item invoice builder. If your invoice already lists the labor, materials and totals, Truss sends it as it is, so the number on the PDF and the amount due should match.",
        },
        {
          type: "list",
          items: [
            "**What you enter:** the invoice PDF, the amount due, a due date and an optional memo.",
            "**What Truss adds:** an invoice number (INV-0001, INV-0002 and so on), a pay page, and a place on the job's ledger.",
            "**What it is not:** an accounting program. Truss does not track expenses or connect to bookkeeping software.",
          ],
        },
        {
          type: "p",
          text: "On a team, money actions stay with the company owner. Teammates can work on jobs, clients and documents, but requesting payment, marking invoices paid, refunds and credits are the owner's to do.",
        },
      ],
    },
    {
      heading: "Send invoices from your phone or your computer",
      blocks: [
        {
          type: "p",
          text: "You can create and send invoices on iPhone in the [Truss iPhone app](/iphone-app) or from any browser in the [web app](/web-app). Both use the same account, so an invoice you send from the truck shows up on your desktop when you get back to the office.",
        },
        {
          type: "p",
          text: "When you send, Truss emails your client the invoice PDF as an attachment with a single Pay with bank or card button. Replies go to your company email, and the email carries your logo and brand color.",
        },
        {
          type: "p",
          text: "You can also text the pay link. Truss never sends the text itself: on iPhone it opens Messages with the link filled in, and on the web it starts a text message for you to send. You can also copy the link and paste it anywhere.",
        },
      ],
    },
    {
      heading: "Online invoice payments: what your client sees",
      blocks: [
        {
          type: "p",
          text: "The pay link opens a page with the amount due, a Pay with bank or card button and your invoice PDF shown right on the page. Your client needs no account. The page also lists any payments, refunds and receipts, and stamps the invoice Paid, Overdue or Processing.",
        },
        {
          type: "p",
          text: "Paying online charges the remaining balance. The client cannot type a smaller amount, so if you want to be paid in parts, send separate invoices. The client pays only the invoice amount; the 1% Truss fee and Stripe's fees come out of your side, as explained on the [payments page](/payments).",
        },
        {
          type: "p",
          text: "If you list Venmo, Cash App or Zelle handles, the page shows them under Other ways to pay while a balance is due. A client who paid another way can tap Already paid another way? and tell you. You get an email and confirm or dismiss the payment in the app.",
        },
      ],
    },
    {
      heading: "Due dates, overdue invoices and what Truss does not automate",
      blocks: [
        {
          type: "p",
          text: "The due date is a date you pick, set to 14 days from today unless you change it. There are no net 15 or net 30 presets. Once the due date passes with money still owed, Truss marks the invoice Overdue on its own.",
        },
        {
          type: "p",
          text: "Truss does not chase clients for you. There are no automatic payment reminders and no late fees. When an invoice is late, resend the email or text the link again. For help deciding terms, read [contractor payment terms explained](/guides/contractor-payment-terms-explained).",
        },
        {
          type: "screenshot",
          screen: "web-home",
          caption: "The web app's Home screen: earnings, what is outstanding and overdue, documents waiting for signature, and recent activity.",
        },
        {
          type: "p",
          text: "Home keeps the follow-up list for you. It shows what is outstanding and overdue, and its task list includes items such as Send invoice for a draft that still needs its PDF, Resend invoice, and Upload receipt for a paid invoice whose client has no receipt yet.",
        },
      ],
    },
    {
      heading: "Recurring invoices for contractors: not offered",
      blocks: [
        {
          type: "p",
          text: "Truss cannot set up recurring invoices, and it does not save a client's card for autopay. Each invoice is sent by you, when you choose to send it.",
        },
        {
          type: "p",
          text: "If you bill the same client on a schedule, such as a monthly maintenance visit, send a new invoice each time. Request payment on the job makes this quick, and the job's ledger shows how much has been billed and paid so far.",
        },
      ],
    },
    {
      heading: "Refunds and credits on invoices",
      blocks: [
        {
          type: "p",
          text: "You can refund all or part of a paid invoice. A card or bank payment is refunded through Stripe back to the client's card or bank account. A cash, check or other payment is refunded by you, and Truss records it with how the money was returned. Either way, the client gets a refund email.",
        },
        {
          type: "p",
          text: "A credit lowers what the client owes on the job's next invoice instead of sending money back. Issue credit on the job, and Truss applies it automatically as a negative line on the next invoice for that job.",
        },
        {
          type: "table",
          caption: "Refund or credit: which to use",
          head: ["", "Refund", "Credit"],
          rows: [
            ["Money goes back", "Now, to the client", "Off the next invoice on the job"],
            ["Starts from", "A paid invoice, in full or in part", "Issue credit on the job"],
            ["Card and bank payments", "Returned through Stripe", "Nothing is returned through Stripe"],
            ["Client sees it", "In a refund email", "As a negative line on the next invoice"],
          ],
        },
        {
          type: "p",
          text: "Refunds do not return fees. The 1% Truss fee and Stripe's fee on the original payment are kept.",
        },
      ],
    },
    {
      heading: "What invoicing costs",
      blocks: [
        {
          type: "p",
          text: "Invoices are unlimited on every plan, including Free, and they never count toward the Free plan's 3 documents a month. When a client pays by card or bank, Truss keeps 1% of the payment and Stripe charges its processing fee. Marking a cash, check, Zelle or Venmo payment as paid costs nothing. See [pricing](/pricing) for the plans.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "What is the best invoicing app for contractors?",
      a: "Look for an app that lets clients pay by card or bank without creating an account, ties each invoice to the job and its contract so you can see what is left to bill, records cash and check payments, and handles refunds and credits. Truss does those things with invoices you upload as PDFs, from iPhone or the web. If you need a line-item builder, recurring billing or accounting sync, Truss does not offer them.",
    },
    {
      q: "How do I send an invoice from my phone?",
      a: "In the Truss iPhone app, open the job, tap Request payment, upload your invoice PDF, set the amount and due date, and send. Truss emails it with a pay button, and you can also text the pay link from your own phone. Android users can do the same in the web app in their phone's browser.",
    },
    {
      q: "Can I make an invoice with line items in Truss?",
      a: "No. Truss sends the invoice PDF you upload, with the amount, due date and memo you enter. Make the itemized invoice in the tool you use now and upload it.",
    },
    {
      q: "Can I set up recurring invoices?",
      a: "No. Truss does not create recurring invoices or charge saved cards. Send a new invoice for each billing period.",
    },
    {
      q: "Does Truss send payment reminders or charge late fees?",
      a: "No. Truss marks an invoice Overdue after its due date, and you resend it or text the link when you choose. There are no automatic reminders or late fees.",
    },
    {
      q: "Can a client pay part of an invoice?",
      a: "Not online: paying online charges the remaining balance. You can record a partial cash, check or other payment yourself, or split the work into several smaller invoices.",
    },
    {
      q: "Do invoices count toward the Free plan's limit?",
      a: "No. The Free plan's 3 documents a month covers estimates, contracts and other documents sent for signature. Invoices are unlimited on every plan.",
    },
  ],
  related: [
    "/payments",
    "/change-orders",
    "/estimates-and-contracts",
    "/guides/how-to-invoice-as-a-contractor",
    "/guides/contractor-payment-terms-explained",
    "/pricing",
  ],
  updated: "2026-12-19",
  ogLine: "Send invoices clients can pay online",
};

export default page;

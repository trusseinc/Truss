import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/web-app",
  kind: "platform",
  title: "Web App for Contractors: Sign and Invoice | Truss",
  description:
    "Truss is a web app for contractors at app.trusspayroll.com. Send documents for e-signature, invoice clients and get paid, on your phone or computer.",
  navLabel: "Web app",
  blurb: "Truss in your browser at app.trusspayroll.com, with the same account and data as the iPhone app.",
  eyebrow: "Web app",
  h1: "The Truss web app for contractors, on your phone or computer",
  intro:
    "Open app.trusspayroll.com in a browser and run your jobs, documents and invoices from there. It is the same account and the same data as the iPhone app, with nothing to install.",
  hero: {
    screen: "web-home",
    caption:
      "The web app's Home: earnings, what is outstanding and overdue, documents waiting for signature and recent activity, with jobs and clients in the sidebar.",
  },
  steps: [
    {
      title: "Sign in",
      text: "Go to app.trusspayroll.com and sign in with your email and password, Google or Apple.",
    },
    {
      title: "Add a PDF to a job",
      text: "Drag a contract, estimate or change order onto the page, or choose a file. On a phone you can take a photo instead.",
    },
    {
      title: "Sign and send",
      text: "Place the fields, sign first with your saved signature, and Truss emails each client a private signing link.",
    },
    {
      title: "Invoice and get paid",
      text: "Upload the invoice PDF with an amount and due date. Your client pays by card or bank from the link in the email.",
    },
  ],
  sections: [
    {
      heading: "A web app for contractors, at app.trusspayroll.com",
      blocks: [
        {
          type: "p",
          text: "The Truss web app is the full Truss product in a browser tab. You open [app.trusspayroll.com](https://app.trusspayroll.com), sign in, and see the same jobs, clients, documents and invoices you see on the [iPhone app](/iphone-app). There is one account, and a job you create on one shows up on the other.",
        },
        {
          type: "p",
          text: "You can sign in with an email and password, with Google, or with Apple. If you set up your company on the iPhone, sign in with the same method on the web and everything is already there.",
        },
        {
          type: "p",
          text: "The web app was built as a port of the iPhone app. Every working feature of the phone app is there, apart from a few that depend on the phone's hardware, which are listed in the table further down.",
        },
      ],
    },
    {
      heading: "Works on your phone and your computer",
      blocks: [
        {
          type: "p",
          text: "The web app adjusts to the screen it is on. On a computer it has a desktop layout with a sidebar, tables and side panels, which suits office work like reviewing every open invoice at once. On a phone it narrows to fit, so you can send a change order from the driveway.",
        },
        {
          type: "p",
          text: "That also makes it the way to use Truss without an iPhone. There is no Android app and no iPad app, so Android users and anyone on a tablet open the web app in their browser instead. The account, plans and data are the same.",
        },
        {
          type: "p",
          text: "Like the rest of Truss, the web app is light mode only and built for contractors in the US, billing in US dollars.",
        },
      ],
    },
    {
      heading: "Contractor software in the browser: what you can do",
      blocks: [
        {
          type: "p",
          text: "Everything in Truss hangs off a job. A job holds the client, the job total, the estimate and contract, any change orders, the invoices, credits and an activity log. The web app gives each job its own page with that ledger at the top.",
        },
        {
          type: "list",
          items: [
            "**Documents for signature:** upload estimates, contracts, change orders and other PDFs, place fields, sign first, and send to clients in the order you set. See [e-signature](/e-signature).",
            "**Change orders:** upload one with an amount, or write one with the built-in form. A change order is added to the job total once everyone has signed. Pro and Business plans only.",
            "**Invoices and payments:** send invoices, take card and bank payments online, record cash, check, Zelle or Venmo payments by hand, and issue refunds or credits.",
            "**Home:** earnings over time, what is outstanding and overdue, documents waiting for you or for others, and tasks such as a document you still need to sign.",
            "**Team:** on Pro and Business, teammates join with a code and work in the same company.",
          ],
        },
        {
          type: "screenshot",
          screen: "web-job",
          caption:
            "A job in the web app: a kitchen remodel with its $48,500 job total, what has been billed and paid, what remains to bill, and the contract waiting for signature.",
        },
      ],
    },
    {
      heading: "Invoicing software for small business, without an install",
      blocks: [
        {
          type: "p",
          text: "Invoices in Truss start from your own PDF. You upload the invoice, enter the amount due, pick a due date (it defaults to 14 days out) and add a memo if you want one. Truss emails the client the PDF with a Pay with bank or card button.",
        },
        {
          type: "p",
          text: "On a job, Request payment bills 10%, 25% or 50% of the job total, the remaining balance, or an amount you type. That keeps progress billing tied to the job, and the job page shows what has been billed and what is left. Read more on [invoicing](/invoicing).",
        },
        {
          type: "p",
          text: "Online payments go through Stripe. Truss charges a 1% fee on each card or bank payment, and Stripe charges its own processing fees, both paid by you. As Stripe's standard US pricing as of December 2026, that is 2.9% + 30¢ for cards and 0.8% capped at $5 for bank (ACH) payments. Cash, check and other payments you mark as paid carry no Truss fee.",
        },
      ],
    },
    {
      heading: "Web app vs iPhone app: the honest differences",
      blocks: [
        {
          type: "p",
          text: "A browser cannot use every part of a phone, so a few things work differently on the web. None of them change what you can send or how your clients sign and pay.",
        },
        {
          type: "table",
          caption: "Where the web app and the iPhone app differ",
          head: ["Task", "Web app", "iPhone app"],
          rows: [
            ["Adding a document", "Choose a file or drag and drop it; on a phone, Take photo", "Document scanner, up to 30 photos, or Files"],
            ["Auto-place fields", "Reads PDFs that contain text; not scanned pages", "Reads text PDFs and scanned pages, on the phone"],
            ["Texting a link", "Opens your device's messaging app through an sms: link; you tap I sent the text", "Opens the Messages composer inside the app"],
            ["Sharing a PDF", "Share menu, copy link or download; PDFs preview in the page", "The iOS share sheet"],
            ["App lock", "No Face ID lock", "Optional Face ID lock"],
            ["Layout", "Desktop layout with sidebar and tables; works at any width", "iPhone, portrait"],
          ],
        },
        {
          type: "p",
          text: "Truss never sends text messages itself on either platform. A text with a signing or payment link always comes from your own phone number.",
        },
      ],
    },
    {
      heading: "Plans and billing in the web app",
      blocks: [
        {
          type: "p",
          text: "The web app uses the same plans as the iPhone app. Free covers 1 user and 3 documents sent a month, and invoices never count toward that. Pro is $19.99 a month for up to 5 users and Business is $49.99 a month for up to 100, each extra user is $9.99 a month, and both paid plans start with a 14-day free trial. Details are on [pricing](/pricing).",
        },
        {
          type: "p",
          text: "When you upgrade, Stripe Checkout opens in a new tab. A plan bought on the web also applies on the iPhone, because it belongs to your company, not to a device.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Do I need to download anything to use the Truss web app?",
      a: "No. Open app.trusspayroll.com in a browser and sign in. There is nothing to install on your computer or phone.",
    },
    {
      q: "Is there a Truss app for Android?",
      a: "No. Truss has no Android app. Android users can use the web app in their phone's browser, with the same features and the same account.",
    },
    {
      q: "Will my jobs from the iPhone app show up on the web?",
      a: "Yes. The iPhone app and the web app share one account and one set of data. A job, document or invoice created on one appears on the other.",
    },
    {
      q: "Can I scan paper documents in the web app?",
      a: "Not with a document scanner. On a phone, the file chooser offers Take photo, and on a computer you can choose or drag in a PDF. Auto-place on the web works on PDFs that contain text, not on photos or scans.",
    },
    {
      q: "Can I text a signing link from the web app?",
      a: "Yes. Text the link opens your device's messaging app with the link ready to send, and afterward you tap I sent the text. The text goes from your own number; Truss does not send SMS.",
    },
    {
      q: "Do my clients use the web app to sign or pay?",
      a: "No. Clients never sign in to Truss. They open a private link from your email or text and sign or pay on a web page at pay.trusspayroll.com.",
    },
  ],
  related: ["/iphone-app", "/e-signature", "/invoicing", "/pricing", "/about-truss"],
  updated: "2026-12-19",
  ogLine: "Truss in your browser",
};

export default page;

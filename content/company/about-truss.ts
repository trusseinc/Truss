import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/about-truss",
  kind: "company",
  title: "About Truss: E-Signature and Invoicing for Contractors",
  description:
    "About Truss: an iPhone and web app for US contractors to send estimates, contracts and change orders for e-signature, and to invoice and get paid.",
  navLabel: "About Truss",
  blurb: "What Truss is, who it is for and not for, what it costs, who builds it, and how it handles data.",
  eyebrow: "About Truss",
  h1: "About Truss",
  intro:
    "Truss is an iPhone and web app for contractors to send estimates, contracts and change orders for e-signature, and to invoice and get paid by card or bank. This page sets out the facts about the product and the company.",
  hero: {
    screen: "web-home",
    caption:
      "The Truss web app's Home: earnings, outstanding and overdue amounts, documents waiting for signature, and recent activity.",
  },
  steps: [
    {
      title: "Open a job",
      text: "Add the client and the job. The job holds every document, invoice and payment that follows.",
    },
    {
      title: "Send documents for signature",
      text: "Upload your own estimate, contract or change order as a PDF, sign it first, and send it to your client.",
    },
    {
      title: "Invoice against the job",
      text: "Upload the invoice PDF with an amount and due date, or bill a share of the job total.",
    },
    {
      title: "Get paid",
      text: "Your client pays by card or bank online, or you record a cash, check or other payment.",
    },
  ],
  sections: [
    {
      heading: "What Truss does",
      blocks: [
        {
          type: "p",
          text: "Truss is an iPhone and web app for contractors to send estimates, contracts and change orders for e-signature, and to invoice and get paid by card or bank. It organizes that work by job, so the signed contract, the change orders and the invoices for one project sit together with a running job total.",
        },
        {
          type: "list",
          items: [
            "**E-signature:** contractors upload their own PDFs, place fields, sign first, and send to clients, who sign with no account. Each completed document gets a certificate of completion and an audit trail.",
            "**Change orders:** uploaded or written in a built-in form, signed by the client, and added to the job total once signed.",
            "**Invoices and payments:** invoices are uploaded PDFs with an amount and due date. Clients pay by card or US bank account through Stripe, or the contractor records a manual payment.",
            "**Jobs and clients:** a job ledger with job total, billed to date, paid net of refunds and remaining to bill.",
          ],
        },
        {
          type: "p",
          text: "Truss runs on two platforms that share one account: the [iPhone app](/iphone-app), for iOS 26 or later, and the [web app](/web-app) at app.trusspayroll.com. Clients sign and pay on web pages at pay.trusspayroll.com and never need the app.",
        },
      ],
    },
    {
      heading: "Who Truss is for",
      blocks: [
        {
          type: "p",
          text: "Truss is for contractors in the United States who send their own paperwork and want signatures and payments in one place. That includes general contractors, remodelers, roofers, plumbers, electricians, HVAC companies, landscapers, painters and handymen.",
        },
        {
          type: "p",
          text: "It fits a solo contractor on the Free plan and a company with a small office team on Pro or Business. It suits people who already have contract and estimate documents they like, because Truss works with those PDFs rather than asking you to rebuild them. Read more on [Truss for contractors](/for/contractors).",
        },
      ],
    },
    {
      heading: "Who Truss is not for",
      blocks: [
        {
          type: "p",
          text: "Truss deliberately does a few things, and it is a poor fit if you need any of the following. Saying so up front saves you a trial.",
        },
        {
          type: "list",
          items: [
            "**Businesses outside the US.** Truss is built for US contractors and works in US dollars only.",
            "**Teams that need accounting integrations.** There is no QuickBooks or other accounting connection.",
            "**Payroll.** Despite the trusspayroll.com address, Truss does not run payroll.",
            "**Expense tracking.** Truss does not track job costs or expenses.",
            "**Native iPad or Android apps.** There are none. iPad and Android users use the web app in a browser.",
            "**Bulk sending.** Each document is sent to its own signers; there is no send-to-many.",
            "**Recurring billing.** Truss cannot create recurring invoices and does not offer autopay or saved client cards.",
            "**Templates or a contract builder.** You upload your own PDFs. Only change orders can be written in the app.",
            "**Automatic reminders.** There are no automatic signing or payment reminders. You resend or text the link yourself.",
          ],
        },
      ],
    },
    {
      heading: "Truss pricing summary",
      blocks: [
        {
          type: "table",
          caption: "Truss plans as of December 2026",
          head: ["Plan", "Price", "Users", "Documents sent a month", "Change orders, teammates, public profile"],
          rows: [
            ["Free", "$0", "1", "3 (invoices never count)", "No"],
            ["Pro", "$19.99/month or $215.89/year", "Up to 5", "Unlimited", "Yes"],
            ["Business", "$49.99/month or $539.89/year", "Up to 100", "Unlimited", "Yes"],
          ],
        },
        {
          type: "p",
          text: "Each user beyond the first on Pro or Business is $9.99 a month. Pro and Business start with a 14-day free trial. On every plan, card and bank payments carry a 1% Truss fee plus Stripe's processing fees, both paid by the contractor. Full details are on [pricing](/pricing).",
        },
      ],
    },
    {
      heading: "Who makes Truss: founders and company facts",
      blocks: [
        {
          type: "p",
          text: "Truss was started by a remodeling contractor and the person who builds its software. Read more about them on the [team](/team) page.",
        },
        {
          type: "h3",
          text: "Founders",
        },
        {
          type: "list",
          items: [
            "**Devan Labbe, CEO.** Co-founder of TMD Remodeling in Salem, Massachusetts, running construction jobs every day.",
            "**Shiwaum Khera, CTO.** At Harvard University, studying Statistics and Biology, and builds the iPhone app, the web app and the backend.",
          ],
        },
        {
          type: "h3",
          text: "Company details",
        },
        {
          type: "table",
          caption: "Truss company facts",
          head: ["Fact", "Detail"],
          rows: [
            ["Legal name", "Trusse, Inc., doing business as Truss"],
            ["Incorporation", "Delaware corporation"],
            ["Contact", "trusshq@gmail.com"],
            ["Products", "Truss iPhone app and Truss web app"],
            ["Market", "Contractors in the United States, in US dollars"],
            ["Terms of Service", "[pay.trusspayroll.com/terms](https://pay.trusspayroll.com/terms)"],
            ["Privacy Policy", "[pay.trusspayroll.com/privacy](https://pay.trusspayroll.com/privacy)"],
          ],
        },
      ],
    },
    {
      heading: "Data and security at Truss",
      blocks: [
        {
          type: "p",
          text: "Truss stores its data with Supabase, hosted in the US, and serves its web pages on Vercel. Email is sent through Resend, and payments are handled by Stripe. Data is encrypted in transit and at rest by those providers.",
        },
        {
          type: "list",
          items: [
            "**Company separation:** row-level security on every table limits each company to its own data.",
            "**Card and bank details:** they go directly to Stripe and are never stored by Truss. Truss keeps the amount, status, payment type and card brand with its last four digits.",
            "**Signed documents:** locked once the first signature lands, with a SHA-256 fingerprint of the final file that cannot be changed. Email verification codes are stored only as hashes.",
            "**Tracking:** no advertising or analytics SDKs, and no cross-app tracking. Auto-place on iPhone reads the document on the phone.",
            "**Your data:** the owner can export a full archive of the company's data and files, or delete the company. Completed signed documents are kept at least 7 years, even after deletion.",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: "Is Truss a payroll company?",
      a: "No. Truss does not run payroll, even though its website is trusspayroll.com. It handles e-signatures, invoices and payments for contractors.",
    },
    {
      q: "Who owns Truss?",
      a: "Truss is a product of Trusse, Inc., a Delaware corporation. It was founded by Devan Labbe, CEO, and Shiwaum Khera, CTO.",
    },
    {
      q: "How do I contact Truss?",
      a: "Email trusshq@gmail.com. The same address handles support, legal notices and Enterprise questions.",
    },
    {
      q: "Can I use Truss outside the United States?",
      a: "No. Truss is built for US contractors and handles money in US dollars only.",
    },
    {
      q: "Is Truss free?",
      a: "There is a Free plan for 1 user with 3 documents sent a month, and invoices never count toward it. Pro is $19.99 a month and Business is $49.99 a month.",
    },
    {
      q: "Does Truss see my clients' card numbers?",
      a: "No. Card and bank numbers go straight to Stripe and Truss never stores them. Truss keeps only the payment amount, status, type and the card's brand and last four digits.",
    },
    {
      q: "What happens to my signed documents if I delete my account?",
      a: "Completed signed documents are kept for at least 7 years, even after a company is deleted. Export your data first if you want your own copy.",
    },
  ],
  related: ["/team", "/pricing", "/web-app", "/iphone-app", "/e-signature", "/for/contractors"],
  updated: "2026-12-19",
  ogLine: "About Truss",
};

export default page;

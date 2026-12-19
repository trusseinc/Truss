import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/iphone-app",
  kind: "platform",
  title: "Contractor App for iPhone: Sign and Invoice | Truss",
  description:
    "Truss is a contractor app for iPhone: scan and sign PDFs, send contracts and change orders for e-signature, and create invoices your clients pay online.",
  navLabel: "iPhone app",
  blurb: "Scan, sign and send documents, and invoice clients, from an iPhone running iOS 26 or later.",
  eyebrow: "iPhone app",
  h1: "A contractor app for iPhone: sign documents and send invoices",
  intro:
    "Scan a contract on the tailgate, sign it, and send it to your client before you leave the site. Truss for iPhone handles your estimates, contracts, change orders and invoices from one app.",
  hero: {
    screen: "home",
    caption:
      "Home in the Truss iPhone app: the earnings chart, outstanding and overdue totals, and an assigned task to sign a change order.",
  },
  steps: [
    {
      title: "Scan or pick the document",
      text: "Scan paper with the camera, pick up to 30 photos, or choose a PDF from Files.",
    },
    {
      title: "Let Truss place the fields",
      text: "Auto-place reads the page on your phone and suggests signature, date, initials and name fields. You check each one.",
    },
    {
      title: "Sign and send from your number",
      text: "Sign with your saved signature, then Truss emails the client, or you text the link from Messages.",
    },
    {
      title: "Invoice and get paid",
      text: "Upload the invoice PDF, set the amount and due date, and your client pays by card or bank.",
    },
  ],
  sections: [
    {
      heading: "A contractor app for iPhone, built for the job site",
      blocks: [
        {
          type: "p",
          text: "Truss for iPhone keeps a contractor's paperwork on the jobs it belongs to. Each job holds the client, the job total, the estimate, the contract, change orders, invoices and payments, so you can answer \"what's left to bill on this one?\" from the truck.",
        },
        {
          type: "p",
          text: "Home shows your earnings over the last week, month or three months, year to date, or all time, plus what is outstanding and what is overdue. Assigned tasks list what needs you next, such as a change order to sign, a payment a client says they sent, or a paid invoice that still needs a receipt.",
        },
        {
          type: "p",
          text: "The app runs on iPhone only, in portrait and light mode. If you also work at a desk, the [web app](/web-app) opens the same account in a browser.",
        },
      ],
    },
    {
      heading: "Sign documents on iPhone: scan, place fields, sign",
      blocks: [
        {
          type: "p",
          text: "To sign a PDF on iPhone with Truss, you add the document, place the fields, and tap to sign. Your saved signature fills each of your fields in one tap. You set it up once by drawing it, typing it in one of four font styles, or uploading an image.",
        },
        {
          type: "h3",
          text: "Three ways to get the document in",
        },
        {
          type: "list",
          items: [
            "**Scan:** the iPhone's document camera captures paper pages, several at a time, into one PDF.",
            "**Photos:** pick up to 30 photos and Truss turns them into a single PDF.",
            "**Files:** choose a PDF from the Files app, up to 25 MB.",
          ],
        },
        {
          type: "h3",
          text: "Auto-place reads the page on the phone",
        },
        {
          type: "p",
          text: "Auto-place looks for signature lines and suggests signature, date, initials and name fields. On iPhone it works on scanned pages and photos as well as text PDFs, and it runs on the phone itself, so the document is not sent anywhere to be read. You review the suggestions, and you can turn the feature off.",
        },
        {
          type: "screenshot",
          screen: "addFields",
          caption:
            "Placing Sign and Date signed fields for a client on an uploaded PDF, with buttons for signature, initials, date, text box, name and checkbox.",
        },
      ],
    },
    {
      heading: "A mobile signature app your clients don't need to install",
      blocks: [
        {
          type: "p",
          text: "You sign first, then your clients sign in the order you set. Truss emails each one a private link. From the iPhone you can also text that link with the Messages composer inside the app, so it arrives from your own number, the one your client already knows.",
        },
        {
          type: "p",
          text: "Clients open the link on any phone or computer, confirm a 6-digit code sent to their email, and sign. They never install an app or create an account. When everyone has signed, each signer gets the sealed PDF with a certificate of completion. The [e-signature](/e-signature) page covers the audit trail in detail.",
        },
        {
          type: "p",
          text: "Change orders work the same way and are added to the job total once everyone has signed. They are part of the Pro and Business plans. See [change orders](/change-orders).",
        },
      ],
    },
    {
      heading: "Create invoices on iPhone and get paid",
      blocks: [
        {
          type: "p",
          text: "As an invoicing app for iPhone, Truss starts from your own invoice PDF. Upload it, enter the amount due, choose a due date (14 days out by default), and send. Your client gets an email with the PDF attached and a Pay with bank or card button, or you text them the pay link yourself.",
        },
        {
          type: "p",
          text: "Clients pay by card or US bank account through Stripe. If they pay another way, mark the invoice paid with Zelle, Venmo, Cash App, Apple Cash, PayPal, check, cash or other. After a manual payment you can attach a receipt photo or PDF and Truss emails it to the client.",
        },
        {
          type: "p",
          text: "Card and bank payments carry a 1% Truss fee plus Stripe's processing fees, paid by you, not your client. Manual payments carry no Truss fee.",
        },
      ],
    },
    {
      heading: "iPhone requirements: iOS 26 or later, iPhone only",
      blocks: [
        {
          type: "p",
          text: "Truss for iPhone needs iOS 26 or later. It is built for iPhone only: there is no iPad version and no Android app. On an iPad or an Android phone, use the web app in the browser with the same account.",
        },
        {
          type: "table",
          caption: "What the iPhone app supports",
          head: ["Item", "iPhone app"],
          rows: [
            ["Devices", "iPhone only, iOS 26 or later"],
            ["iPad and Android", "No native app; use the web app in a browser"],
            ["Document input", "Scanner, up to 30 photos, Files"],
            ["Auto-place", "On the phone, including scanned pages"],
            ["Texting links", "Messages composer, from your own number"],
            ["App lock", "Optional Face ID lock and a privacy cover in the app switcher"],
            ["Appearance", "Light mode, portrait"],
            ["Region", "US contractors, US dollars"],
          ],
        },
        {
          type: "p",
          text: "The optional Face ID lock asks for your face before the app opens, and the privacy cover hides the screen in the app switcher.",
        },
      ],
    },
    {
      heading: "Plans are bought on the web, not in the app",
      blocks: [
        {
          type: "p",
          text: "The iPhone app has no in-app purchase. It shows the plans, and Upgrade on the web opens Stripe Checkout in your browser. The plan then applies to your company on the iPhone and the web.",
        },
        {
          type: "p",
          text: "Free covers 1 user and 3 documents sent a month. Pro is $19.99 a month and Business is $49.99 a month, with a 14-day free trial on either. See [pricing](/pricing) for yearly prices and extra users.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "How do I sign a PDF on my iPhone?",
      a: "Open the PDF in Truss from Files, a scan or photos, place a signature field, and tap it to apply your saved signature. You create the saved signature once by drawing, typing or uploading it.",
    },
    {
      q: "Does Truss work on iPad?",
      a: "There is no iPad app. On an iPad you can open the Truss web app in the browser and use the same account.",
    },
    {
      q: "Which iOS version does Truss need?",
      a: "iOS 26 or later. The app is built for iPhone only.",
    },
    {
      q: "Can I text a signing link from my own number?",
      a: "Yes. The iPhone app opens the Messages composer with the link ready, so the text comes from your number. Truss itself never sends text messages.",
    },
    {
      q: "Can I buy a Truss plan inside the iPhone app?",
      a: "No. Plans are bought on the web through Stripe Checkout, which the app opens in your browser. The plan then applies to your company in the app too.",
    },
    {
      q: "Can I lock the Truss app with Face ID?",
      a: "Yes. You can turn on an optional Face ID lock, and the app hides its contents in the app switcher.",
    },
    {
      q: "Can I create an invoice from scratch on my iPhone?",
      a: "Not line by line. Truss invoices start from a PDF you upload, with an amount due and a due date. Make the invoice in the tool you already use, save it as a PDF, and send it from Truss.",
    },
  ],
  related: ["/web-app", "/e-signature", "/invoicing", "/change-orders", "/pricing"],
  updated: "2026-12-19",
  ogLine: "Truss for iPhone",
};

export default page;

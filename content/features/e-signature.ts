import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/e-signature",
  kind: "feature",
  title: "E-Signature App for Contractors | Truss",
  description:
    "Send contracts, estimates and change orders for e-signature from iPhone or the web. Clients sign online with no account. Audit trail and signed PDF.",
  navLabel: "E-signature",
  blurb: "Send PDFs for signature, place fields, and get a sealed signed PDF with an audit trail.",
  eyebrow: "E-signature",
  h1: "Sign documents online, and get your clients' signatures too",
  intro:
    "Upload a contract, estimate or change order, place the fields, sign it yourself, and send it. Your clients sign on any phone or computer, with no account and no app.",
  hero: {
    screen: "addFields",
    caption: "Placing Sign and Date signed fields for a client on an uploaded PDF in the Truss iPhone app.",
  },
  steps: [
    {
      title: "Upload the PDF",
      text: "Scan paper on iPhone, pick photos, or choose a PDF from Files or your computer, up to 25 MB.",
    },
    {
      title: "Place the fields",
      text: "Add signature, initials, date signed, name, text and checkbox fields for each signer, or let Truss suggest them.",
    },
    {
      title: "Sign first, then send",
      text: "You sign with your saved signature, then Truss emails your client a private link. You can also text it from your own phone.",
    },
    {
      title: "Get the signed PDF",
      text: "When everyone has signed, each signer gets the sealed PDF with a certificate of completion attached.",
    },
  ],
  sections: [
    {
      heading: "An e-signature app built around contractor paperwork",
      blocks: [
        {
          type: "p",
          text: "Most of a contractor's paperwork needs a signature: the estimate the homeowner approves, the contract before work starts, and every change order when the scope moves. Truss is a document signing app for exactly those papers, and it keeps each one on the job it belongs to, next to the invoices and payments.",
        },
        {
          type: "p",
          text: "You bring your own documents. Truss works with the PDFs you already use, whether they come from a template in your word processor, a supplier's form or a page you scan on site. There is no document builder to learn and nothing to retype.",
        },
        {
          type: "list",
          items: [
            "**Document types:** estimates, contracts, change orders and any other document you need signed.",
            "**Ways to add a file:** scan paper with the iPhone camera, pick up to 30 photos (they become one PDF), or choose a file. On the web you can drag a PDF onto the page.",
            "**Where it lives:** every document is filed on a job and a client, so you can find it later from either.",
          ],
        },
      ],
    },
    {
      heading: "Fill and sign a PDF: the fields you can place",
      blocks: [
        {
          type: "p",
          text: "Truss has six field types: **signature**, **initials**, **date signed**, **name**, **text** and **checkbox**. Each field belongs to one signer and can be required or optional. You can copy a field to every page, which saves time on contracts that need initials on each page.",
        },
        {
          type: "p",
          text: "Every signer needs at least a signature and a date signed field before you can send. If you send a document without placing any fields, Truss adds a signature page at the end so it can still be signed.",
        },
        {
          type: "p",
          text: "Auto-place can suggest signature, date, initials and name fields where the PDF has signature lines. On iPhone it reads the document on the phone itself, including scanned pages. In the [web app](/web-app) it works on PDFs that contain text. You review every suggestion before sending.",
        },
      ],
    },
    {
      heading: "Signing order: you sign first, then your clients in order",
      blocks: [
        {
          type: "p",
          text: "In Truss the sender always signs first. That way the client receives a document you have already committed to. After you sign, the other signers follow in the order you set, and each one is emailed only when it is their turn. You can add as many clients or co-owners as the document needs, or none at all.",
        },
        {
          type: "p",
          text: "Each signer gets their own private link. Truss emails it, and on iPhone you can also text the link from your own phone with Messages, or copy and share it. You can add a note of up to 500 characters for the signer.",
        },
        {
          type: "screenshot",
          screen: "web-recipients",
          caption: "In the web app, a contract waiting for the client, with options to text or copy their signing link.",
        },
      ],
    },
    {
      heading: "How your client signs: no account, no app",
      blocks: [
        {
          type: "p",
          text: "Your client opens the link on any phone or computer. To protect the document, they confirm a 6-digit code sent to their email, then agree to sign electronically after reading a short consent notice. They adopt a signature by drawing it, typing it or uploading an image, and tap each field to sign.",
        },
        {
          type: "p",
          text: "If something is wrong, the client can decline and give a reason, and you get an email. There is no Truss account for them to create and nothing to download.",
        },
      ],
    },
    {
      heading: "Audit trail, certificate and the signed PDF",
      blocks: [
        {
          type: "p",
          text: "Truss records each step in an audit trail: sent, viewed, consent given, code verified, signed, declined or completed, with the time, IP address and browser. When the last signer finishes, Truss flattens the fields into the PDF, adds a **certificate of completion** with the signers, times and audit trail, and stores a SHA-256 fingerprint of the file so anyone can check later that it was not changed.",
        },
        {
          type: "p",
          text: "Every signer is emailed the signed PDF. You can download the signed document, the certificate, or both in one file.",
        },
        {
          type: "table",
          caption: "What Truss keeps for each signed document",
          head: ["Record", "What it contains"],
          rows: [
            ["Audit trail", "Each event with its time, IP address and browser"],
            ["Certificate of completion", "Document ID, signers, consent, verification and signing times, and the audit trail"],
            ["Signed PDF", "Fields flattened into the pages, certificate attached, write-once"],
            ["SHA-256 hash", "A fingerprint of the final file, stored so it can be re-checked"],
          ],
        },
      ],
    },
    {
      heading: "Is an e-signature legally binding?",
      blocks: [
        {
          type: "p",
          text: "In the US, the federal ESIGN Act and state laws based on UETA give electronic signatures the same legal effect as signatures on paper for most business documents. Truss's signing flow, with consent to sign electronically, identity checks by email code and a full audit trail, is intended to satisfy ESIGN and UETA. Some documents, such as wills, are excluded by law. Read the details in [our guide to e-signature law](/guides/is-an-electronic-signature-legally-binding).",
        },
        {
          type: "note",
          title: "General information, not legal advice",
          text: "If you are unsure whether a particular document can be signed electronically, ask a lawyer in your state.",
        },
      ],
    },
    {
      heading: "What an e-signature app costs with Truss",
      blocks: [
        {
          type: "p",
          text: "On the Free plan you can send 3 documents a month for signature, and drafts and resends don't count. Pro ($19.99 a month) and Business ($49.99 a month) send unlimited documents and add [change orders](/change-orders) and teammates. See [pricing](/pricing) for every detail.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Do my clients need an account to sign?",
      a: "No. Clients sign from a private link on any phone or computer. They confirm a 6-digit code sent to their email, agree to sign electronically, and sign. They never create a Truss account or download an app.",
    },
    {
      q: "Can I sign a PDF on my iPhone?",
      a: "Yes. Upload or scan the PDF in the Truss iPhone app, place your fields, and sign with your saved signature in one tap. You can draw, type or upload your signature once and reuse it.",
    },
    {
      q: "What is the best app to sign documents?",
      a: "Look for an app that lets signers sign without an account, records an audit trail, attaches a certificate of completion, and fits how you send documents. Truss does all of that and files each signed document on the job with its invoices, which suits contractors. Whether it is right for you depends on the papers you send.",
    },
    {
      q: "Can I choose a different signing order?",
      a: "No. In Truss you always sign first, then your clients sign in the order you set. Each signer is emailed when it is their turn.",
    },
    {
      q: "Does Truss send reminders to sign?",
      a: "Not automatically. You can resend the email or text the signing link again whenever you need to.",
    },
    {
      q: "Can I change a document after I send it?",
      a: "No. A sent document is locked so everyone signs the same thing. Before anyone has signed you can void it and send a new one.",
    },
    {
      q: "How much does an e-signature app cost?",
      a: "Truss is free for up to 3 documents a month. Pro is $19.99 a month and Business is $49.99 a month, both with unlimited documents. Other e-signature apps price by user and by the number of documents sent, so compare what you would actually send.",
    },
  ],
  related: [
    "/estimates-and-contracts",
    "/change-orders",
    "/guides/how-to-get-a-contract-signed-online",
    "/guides/is-an-electronic-signature-legally-binding",
    "/compare/docusign",
    "/iphone-app",
  ],
  updated: "2026-12-19",
  ogLine: "E-signatures for contractors",
};

export default page;

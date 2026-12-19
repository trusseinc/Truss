import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/for/electricians",
  kind: "trade",
  title: "Electrician Invoicing and Estimate App | Truss",
  description:
    "An electrician invoicing and estimate app: initials on each page of the contract, change orders when the scope grows, and invoices paid by card or bank.",
  navLabel: "Electricians",
  blurb: "Estimates and contracts with initials on every page, change orders when the scope grows, and invoices clients pay online.",
  eyebrow: "For electricians",
  h1: "An electrician invoicing and estimate app for panel upgrades and service work",
  intro:
    "Send an electrical estimate the homeowner signs on their phone, require initials on every page of the contract, put added work in a signed change order, and invoice against the job total.",
  hero: {
    screen: "addFields",
    caption: "Placing a client's Sign and Date signed fields on a PDF in the Truss iPhone app, with buttons for signature, initials, date, text box, name and checkbox.",
  },
  steps: [
    {
      title: "Upload the estimate or contract",
      text: "Scan the page or choose the PDF. Enter the job total so Truss can bill against it.",
    },
    {
      title: "Place fields on every page",
      text: "Add the homeowner's signature and date, then copy an initials field to every page in one step.",
    },
    {
      title: "Send and track the signature",
      text: "You sign first. The homeowner signs from a private link, and the job shows when the contract is complete.",
    },
    {
      title: "Invoice by stage",
      text: "Request a deposit, then the remaining balance after inspection, and take card, bank, cash or check.",
    },
  ],
  sections: [
    {
      heading: "Electrical estimates the homeowner can approve from their phone",
      blocks: [
        {
          type: "p",
          text: "Say a homeowner wants their 100-amp panel replaced with a 200-amp panel and you quote $4,600. Upload the estimate PDF in Truss, enter $4,600 as the total, and send it for signature. The homeowner gets a link by email, or by text from your phone, and signs without making an account.",
        },
        {
          type: "p",
          text: "If you write estimates by hand, scan the sheet with the iPhone camera. The iPhone app can suggest signature, date, initials and name fields even on a scanned page, reading it on the phone itself, and you confirm each one before sending. In the web app, suggestions work on PDFs that contain text.",
        },
      ],
    },
    {
      heading: "Initials on every page of an electrical contract",
      blocks: [
        {
          type: "p",
          text: "Some contracts ask the client to initial each page, so no one can later say they never saw page three. In Truss you place one initials field for the homeowner and copy it to every page. Each field can be required or optional, and the homeowner cannot finish until every required field is filled.",
        },
        {
          type: "p",
          text: "Two other field types are handy for electrical work. A **checkbox** can stand next to a line in your contract the homeowner should acknowledge, such as a note that power will be off during the panel swap. A **text** field lets them fill in something you need, like a gate code or a good number to reach them on the day.",
        },
        {
          type: "table",
          caption: "Fields you might place on a hypothetical three-page panel upgrade contract",
          head: ["Page", "Field", "Signer", "Required"],
          rows: [
            ["Every page", "Initials", "Homeowner", "Yes"],
            ["Page 2", "Checkbox next to the power-outage note", "Homeowner", "Yes"],
            ["Page 2", "Text box for access instructions", "Homeowner", "No"],
            ["Page 3", "Signature, name and date signed", "You and the homeowner", "Yes"],
          ],
        },
        {
          type: "p",
          text: "Every signer needs at least a signature and a date signed field before Truss lets you send. The [e-signature](/e-signature) page lists every field type, and the [contract signing guide](/guides/how-to-get-a-contract-signed-online) walks through sending one.",
        },
      ],
    },
    {
      heading: "When the scope changes after you start",
      blocks: [
        {
          type: "p",
          text: "Electrical scopes grow. An inspection may call for work your quote didn't include, or the homeowner decides mid-job that they want an EV charger circuit while you are in the panel anyway. Whatever the cause, record it as a change order and get it signed before you do the extra work.",
        },
        {
          type: "list",
          items: [
            "**Work added after an inspection:** \"Additional work requested at rough inspection,\" described as specifically as you can, +$780.",
            "**Homeowner add-on:** \"Add a dedicated 240-volt circuit and outlet in the garage for an EV charger,\" +$1,240.",
          ],
        },
        {
          type: "p",
          text: "With both signed, the $4,600 job becomes $6,620, and the job's activity log records each change to the total. A declined change order never changes the total. Change orders are on Pro and Business; you can write one from the job or upload your own PDF. See [change orders](/change-orders).",
        },
        {
          type: "note",
          title: "Permits and inspections",
          text: "Truss does not pull permits, schedule inspections or track code requirements. It records what you and the homeowner agreed to and bills it.",
        },
      ],
    },
    {
      heading: "Electrician invoicing: deposit, then the balance",
      blocks: [
        {
          type: "p",
          text: "For the panel upgrade, you might bill 25% before ordering the panel and the rest when the job passes final inspection. Request payment from the job and tap 25%: Truss fills in $1,150, a quarter of $4,600. Attach your invoice PDF, set the due date and send.",
        },
        {
          type: "p",
          text: "After both change orders are signed, Request payment with Remaining balance fills in $5,470: the $6,620 job total minus the $1,150 already billed. The homeowner pays from the link by card or US bank account, or you mark it paid when a check arrives. The [invoicing](/invoicing) page covers due dates, memos and sending.",
        },
      ],
    },
    {
      heading: "Small service calls without a job",
      blocks: [
        {
          type: "p",
          text: "Not every call needs an estimate. For a dead outlet or a tripping breaker, send a standalone invoice with just the client, the amount, the due date and your invoice PDF. Text the pay link before you leave, or email it with the PDF attached.",
        },
        {
          type: "p",
          text: "Customers who would rather pay another way can tell you on the pay page that they already paid another way, for example by Zelle or check. You confirm it in Truss, and the invoice is marked paid.",
        },
      ],
    },
    {
      heading: "A paper trail for every electrical job",
      blocks: [
        {
          type: "p",
          text: "Each signed document carries an audit trail with the time, IP address and browser for every event, a certificate of completion, and a SHA-256 fingerprint so you can show the file wasn't changed. Each job keeps an activity log, including every change to the job total. Home search finds any job, document, invoice or client.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Can I require initials on each page of a contract?",
      a: "Yes. Place an initials field for the homeowner and copy it to every page. Mark it required and they can't finish signing without initialing each one.",
    },
    {
      q: "How do I bill for work added after an inspection?",
      a: "Send a change order describing the added work and its price. Once the homeowner signs, Truss adds it to the job total, and your remaining balance includes it.",
    },
    {
      q: "Can I add a checkbox the customer has to tick?",
      a: "Yes. Checkbox is one of six field types, and you can make it required.",
    },
    {
      q: "Does Truss pull permits or track inspections?",
      a: "No. Truss handles estimates, contracts, change orders, invoices and payments. Permits and inspections stay in your own process.",
    },
    {
      q: "Can I scan a handwritten electrical estimate?",
      a: "Yes, with the iPhone app's document scanner. The pages become one PDF, and the app can suggest where the signature fields go.",
    },
    {
      q: "Can my foreman send estimates for me?",
      a: "Yes, on Pro or Business. Teammates can upload, send and sign estimates, contracts and change orders. Creating invoices and recording payments stays with the owner.",
    },
  ],
  related: [
    "/e-signature",
    "/change-orders",
    "/invoicing",
    "/guides/how-to-get-a-contract-signed-online",
    "/iphone-app",
  ],
  updated: "2026-12-19",
  ogLine: "Electrical estimates, signed and paid",
};

export default page;

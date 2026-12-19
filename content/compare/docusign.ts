import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/compare/docusign",
  kind: "compare",
  title: "Truss vs DocuSign for Contractors: Prices, Features",
  description:
    "Truss vs DocuSign for contractors: plan prices as of December 2026, signing features, payments and change orders side by side, with honest trade-offs.",
  navLabel: "Truss vs DocuSign",
  blurb: "Prices, signing features and payments compared, including where DocuSign is the better choice.",
  eyebrow: "Compare",
  h1: "Truss vs DocuSign for contractors",
  intro:
    "DocuSign is a general-purpose e-signature service. Truss is built for contractors and puts signatures, change orders, invoices and payments on the same job. Here is how they compare, with DocuSign's published prices as of December 2026.",
  hero: {
    screen: "web-recipients",
    caption:
      "A contract waiting for the client's signature in the Truss web app, with options to text the signing link to a phone number or copy it.",
  },
  steps: [
    {
      title: "Count what you send",
      text: "Add up the contracts, estimates and change orders you send for signature in a typical month and year.",
    },
    {
      title: "Count who sends",
      text: "List the people in your company who need to send or sign documents.",
    },
    {
      title: "Price both",
      text: "Apply those numbers to each plan below, remembering DocuSign's listed prices are on an annual commitment.",
    },
    {
      title: "Check the gaps",
      text: "Look at the features each one lacks and decide which gaps you can live with.",
    },
  ],
  sections: [
    {
      heading: "Truss vs DocuSign at a glance",
      blocks: [
        {
          type: "p",
          text: "The short version: DocuSign is a broad e-signature platform with templates, bulk sending, many integrations and apps on every major device. Truss is narrower. It handles the signatures a contractor needs and adds invoices, card and bank payments, change orders and job totals in the same place.",
        },
        {
          type: "table",
          caption:
            "Truss vs DocuSign eSignature. DocuSign facts are from its US pricing page as of December 2026; prices can change.",
          head: ["", "DocuSign eSignature", "Truss"],
          rows: [
            ["Entry plan", "Personal: $11/month, annual commitment of $132, 1 user, 5 envelopes a month", "Free: $0, 1 user, 3 documents sent a month"],
            ["Mid plan", "Standard: $30/user/month, annual commitment, 100 envelopes per user per year", "Pro: $19.99/month or $215.89/year, up to 5 users, unlimited documents"],
            ["Upper plan", "Business Pro: $45/user/month, annual commitment, 100 envelopes per user per year", "Business: $49.99/month or $539.89/year, up to 100 users, unlimited documents"],
            ["Extra users", "Priced per user on Standard and Business Pro", "$9.99/month each on Pro and Business"],
            ["Monthly, no commitment", "Standard and Business Pro offer monthly plans with up to 10 envelopes per user per month; the price is not shown on the pricing page", "Every plan is monthly or yearly; cancel at the end of the period"],
            ["Signers need an account", "No", "No"],
            ["Audit trail and certificate of completion", "Yes, all plans", "Yes, all plans"],
            ["Templates", "Yes; shared templates from Standard up", "No; you upload your own PDFs"],
            ["Bulk send", "Business Pro (Enhanced on request)", "No"],
            ["Signing order", "Signing workflow on all plans; conditional and delayed routing on Enhanced", "You sign first, then clients in the order you set"],
            ["Texting the signing link", "SMS delivery is a paid add-on", "You text it from your own phone"],
            ["Collecting payment", "DocuSign Payments on Business Pro and Enhanced", "Invoices with card and bank payments on every plan; 1% Truss fee plus Stripe's fees"],
            ["Change orders and job totals", "Not listed on the eSignature pricing page", "Change orders update the job total once signed (Pro and Business)"],
            ["Apps", "iPhone, iPad, Android and Windows", "iPhone (iOS 26 or later) and a web app"],
            ["Integrations", "1000+ pre-built integrations", "None"],
          ],
        },
        {
          type: "p",
          text: "Check current DocuSign prices on [DocuSign's eSignature pricing page](https://ecom.docusign.com/plans-and-pricing/esignature). Its listed prices are shown as \"Annual | Billed monthly\", and tax may apply.",
        },
        {
          type: "note",
          title: "Trademark note",
          text: "Truss is not affiliated with DocuSign. DocuSign is a trademark of its owner.",
        },
      ],
    },
    {
      heading: "DocuSign pricing comparison for a contractor's office",
      blocks: [
        {
          type: "p",
          text: "The two services count differently. DocuSign counts **envelopes**, and Standard and Business Pro allow a total of 100 per user per year on the annual plans. Truss counts **documents sent** only on the Free plan; Pro and Business have no document limit, and invoices never count on any plan.",
        },
        {
          type: "p",
          text: "Take a hypothetical remodeling company with 3 people who send documents, sending about 15 contracts, estimates and change orders a month, or 180 a year.",
        },
        {
          type: "list",
          items: [
            "**DocuSign Standard:** 3 users at $30 per user per month is $90 a month on an annual commitment, as of December 2026. Their combined allowance is 300 envelopes a year.",
            "**Truss Pro:** $19.99 a month plus 2 extra users at $9.99 each is $39.97 a month, with no document limit. Card and bank payments on invoices add a 1% Truss fee plus Stripe's fees.",
          ],
        },
        {
          type: "p",
          text: "Your own numbers will differ, especially if you need DocuSign's integrations or only one person sends. See every Truss price on [pricing](/pricing).",
        },
      ],
    },
    {
      heading: "Where DocuSign is better",
      blocks: [
        {
          type: "p",
          text: "DocuSign is the stronger choice for several kinds of business, and it is worth being plain about them.",
        },
        {
          type: "list",
          items: [
            "**More devices.** DocuSign has apps for iPhone, iPad, Android and Windows. Truss has an iPhone app and a web app only.",
            "**Integrations.** DocuSign lists more than 1000 pre-built integrations. Truss has none, including no accounting connection.",
            "**Templates.** DocuSign keeps reusable templates, shared across a team from Standard up. In Truss you upload the PDF each time.",
            "**Bulk send.** Business Pro can send one document to many recipients. Truss sends each document to its own signers.",
            "**Flexible routing.** Enhanced adds conditional and delayed routing. Truss has one order: you first, then your clients in sequence.",
            "**Outside the US.** Truss is only for US businesses working in US dollars.",
            "**Client requests.** Some commercial clients or general contractors may ask you to use DocuSign by name.",
          ],
        },
      ],
    },
    {
      heading: "Where Truss fits contractors better",
      blocks: [
        {
          type: "p",
          text: "Truss is built around the job rather than the envelope. The contract, each change order and each invoice sit on the same job, with the job total, what has been billed and what is left to bill.",
        },
        {
          type: "list",
          items: [
            "**Invoices and payments in the same place.** Send an invoice and your client pays by card or bank on every plan, including Free. See [payments](/payments).",
            "**Change orders that update the job total.** Once everyone signs a change order, Truss adds it to the job total and offers to put it on your invoices. See [change orders](/change-orders).",
            "**Monthly plans with no annual commitment.** Pay month to month, or yearly for 10% off, with a 14-day free trial on Pro and Business.",
            "**No envelope counting on paid plans.** Pro and Business send unlimited documents, and invoices never count toward the Free limit.",
            "**Texts from your own number.** You text signing and pay links from your phone at no added cost from Truss.",
          ],
        },
        {
          type: "screenshot",
          screen: "web-job",
          caption:
            "A job in the Truss web app: the $48,500 job total, billed to date, paid net of refunds, remaining to bill, and the contract waiting for signature.",
        },
      ],
    },
    {
      heading: "How signing compares for your clients",
      blocks: [
        {
          type: "p",
          text: "For the person signing, the two are close. With both, a client signs from a link without creating an account, and the finished document comes with a certificate of completion and an audit trail.",
        },
        {
          type: "p",
          text: "In Truss, the client confirms a 6-digit code sent to their email, agrees to sign electronically, and draws, types or uploads a signature. Truss records each event with its time, IP address and browser, seals the final PDF with a SHA-256 fingerprint, and emails it to every signer. Truss's flow is intended to satisfy ESIGN and UETA. More on [e-signature](/e-signature).",
        },
      ],
    },
    {
      heading: "DocuSign competitors: what to check before you choose",
      blocks: [
        {
          type: "p",
          text: "If you are comparing DocuSign competitors for a contracting business, these questions sort them quickly.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "How many documents a year will you send, and how is the limit counted?",
            "Is the listed price on an annual commitment or month to month?",
            "Do you need to collect payment, and on which plan is that included?",
            "Does it need to connect to accounting or other software you use?",
            "Which devices do you and your crew use: iPhone, iPad, Android or a computer?",
            "Do you need templates or bulk sending, or do you send one document to one client at a time?",
          ],
        },
        {
          type: "p",
          text: "If Truss sounds like the right fit and you are moving from DocuSign, our page on a [DocuSign alternative](/docusign-alternative) covers how to switch.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "How much does DocuSign cost for a small contractor?",
      a: "As of December 2026, DocuSign's US pricing page lists Personal at $11 a month (an annual commitment of $132) with 5 envelopes a month, Standard at $30 per user per month and Business Pro at $45 per user per month, both on annual commitments. Enhanced is priced by sales.",
    },
    {
      q: "Can I collect payments with DocuSign?",
      a: "DocuSign's pricing page says DocuSign Payments is only available on Business Pro and Enhanced, as of December 2026. Truss includes invoices with card and bank payments on every plan, with a 1% Truss fee plus Stripe's fees on each payment.",
    },
    {
      q: "Does Truss have templates like DocuSign?",
      a: "No. Truss has no templates or contract builder. You upload the PDF you already use and place the fields, and auto-place can suggest them for you.",
    },
    {
      q: "Is a Truss signature as valid as a DocuSign signature?",
      a: "In the US, ESIGN and UETA govern electronic signatures whichever service you use. Truss's signing flow, with consent, an email code and an audit trail, is intended to satisfy ESIGN and UETA. This is general information, not legal advice.",
    },
    {
      q: "Does Truss have bulk send?",
      a: "No. Each Truss document goes to its own signers, one document at a time. If you need to send one form to many people at once, DocuSign's Business Pro plan lists bulk send.",
    },
    {
      q: "Can I use Truss on Android the way I use DocuSign?",
      a: "Not as a native app. Truss has no Android app, but you can open the web app in your phone's browser, with the same account as the iPhone app.",
    },
  ],
  related: ["/docusign-alternative", "/e-signature", "/pricing", "/payments", "/change-orders"],
  updated: "2026-12-19",
  ogLine: "Truss vs DocuSign for contractors",
};

export default page;

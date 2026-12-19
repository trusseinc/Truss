import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/guides/estimate-vs-quote-vs-contract",
  kind: "guide",
  title: "Estimate vs Quote vs Contract for Contractors | Truss",
  description:
    "Estimate vs quote vs contract: what each document means for a contractor, how binding each tends to be, when to use which, and how change orders fit in.",
  navLabel: "Estimate vs quote vs contract",
  blurb: "What separates an estimate, a quote and a contract, and when a contractor should use each.",
  eyebrow: "Guide",
  h1: "Estimate vs quote vs contract: what is the difference?",
  intro:
    "An estimate is your informed guess at the price, a quote is a firm price for set work, and a contract is the signed agreement that governs the job. This guide explains how they differ in practice and how one leads to the next.",
  summary:
    "An estimate is an approximate price that can change as you learn more about the job. A quote is a fixed price for a defined scope, usually good for a limited time. A contract is the signed agreement that sets the scope, price, schedule and payment terms, and it is the document both sides are held to. Change orders then amend the contract when the scope moves.",
  hero: {
    screen: "job",
    caption:
      "A driveway sealcoat job on iPhone, with its completed estimate and contract, an invoice, and the job total, billed and remaining amounts.",
  },
  sections: [
    {
      heading: "Estimate vs quote vs contract: the definitions",
      blocks: [
        {
          type: "note",
          title: "General information, not legal advice",
          text: "How binding a document is depends on its wording, what both sides did, and your state's law. If a dispute is likely or the job is large, have a lawyer review your documents.",
        },
        {
          type: "h3",
          text: "Estimate",
        },
        {
          type: "p",
          text: "An **estimate** is an informed approximation of what a job will cost. You give one when there are still unknowns: what is behind the drywall, how much rot is under the shingles, which fixtures the client will choose. A good estimate says it is an estimate and lists what could move the price.",
        },
        {
          type: "h3",
          text: "Quote",
        },
        {
          type: "p",
          text: "A **quote** is a fixed price for a clearly defined piece of work. Once you know the scope well enough to commit, you quote it. Quotes usually carry an expiry date, because material prices and your schedule change. Some contractors use \"bid\" or \"proposal\" for the same thing.",
        },
        {
          type: "h3",
          text: "Contract",
        },
        {
          type: "p",
          text: "A **contract** is the agreement both sides sign before work starts. It sets out the scope, the price, the payment schedule, the timeline, who handles permits, what happens if the job changes, and how either side can end it. It is the document you point to when there is a disagreement.",
        },
      ],
    },
    {
      heading: "How binding is an estimate, a quote or a contract?",
      blocks: [
        {
          type: "p",
          text: "In general terms, the more specific and the more clearly agreed a document is, the more weight it carries. An estimate is usually treated as a guide, not a promise. A quote that the client accepts in writing can come close to an agreement on price. A signed contract is the one both parties expect to be held to.",
        },
        {
          type: "p",
          text: "The label at the top of the page matters less than what the document says and what happened next. An \"estimate\" that lists exact work and a fixed price, signed by the client, can look a lot like a contract. A \"contract\" missing basic terms can be hard to enforce. Write each document to match what you intend it to be.",
        },
        {
          type: "table",
          caption: "Estimate, quote and contract compared (in general terms)",
          head: ["", "Estimate", "Quote", "Contract"],
          rows: [
            ["Price", "Approximate, may change", "Fixed for the stated scope", "Agreed price, changed only by change order"],
            ["Scope", "Broad, with known unknowns", "Defined", "Defined in detail, with exclusions"],
            ["Time limit", "Often none", "Usually valid for a set period", "Runs for the job"],
            ["Signed by", "Often no one, or client approval", "Client acceptance", "Both parties"],
            ["How binding", "Usually a guide", "Can bind on price once accepted", "The document both sides are held to"],
            ["Typical use", "Early pricing, uncertain jobs", "Well-understood work", "Before any work starts"],
          ],
        },
      ],
    },
    {
      heading: "When to send an estimate, a quote or a contract",
      blocks: [
        {
          type: "list",
          items: [
            "**Send an estimate** when the client wants a ballpark, when you have not seen everything, or when the job depends on choices they have not made. Say what the price assumes.",
            "**Send a quote** when the scope is clear and you are ready to commit to a number. Put an expiry date on it and list what is not included.",
            "**Send a contract** once the client says yes, before you order materials or start work. Every job worth a deposit is worth a contract.",
          ],
        },
        {
          type: "p",
          text: "Small, simple jobs may go straight from a quote to a short contract. Larger or riskier jobs often run through all three: a rough estimate to see if the client is serious, a firm quote after a site visit, then the contract.",
        },
        {
          type: "p",
          text: "Asking the client to approve an estimate in writing is still worth it. It records that they saw the number and the assumptions behind it, which helps when the final price differs.",
        },
      ],
    },
    {
      heading: "How an estimate turns into a contract in practice",
      blocks: [
        {
          type: "p",
          text: "The estimate does not become the contract on its own. In practice, you take the approved estimate or quote and write a separate contract that carries its price and scope forward, then add the terms an estimate leaves out.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "The client approves the estimate or accepts the quote.",
            "You write the contract with the agreed price and a detailed scope, and refer to the estimate if it helps.",
            "Add payment terms: the deposit, the progress payments and when the final payment is due.",
            "Add the schedule, exclusions, permit responsibility, warranty and how changes will be handled.",
            "Both sides sign before work begins, and each keeps a copy.",
          ],
        },
        {
          type: "p",
          text: "Our guides on [deposits and progress billing](/guides/deposits-and-progress-billing) and [contractor payment terms](/guides/contractor-payment-terms-explained) cover the money side of the contract in more detail.",
        },
      ],
    },
    {
      heading: "Where change orders fit",
      blocks: [
        {
          type: "p",
          text: "A **change order** is a signed amendment to the contract. When the client adds work, swaps a material, or you find a problem the contract did not cover, you write a change order with the new work, the price change and any schedule change, and both sides sign it before the work is done.",
        },
        {
          type: "p",
          text: "Change orders are why the contract should say how changes are handled. Without that clause, every change becomes a negotiation. With it, each change is a short document that updates the job total. See [how to write a change order](/guides/how-to-write-a-change-order).",
        },
      ],
    },
    {
      heading: "Sending estimates for approval with a contractor estimate app",
      blocks: [
        {
          type: "p",
          text: "Truss is one way to send estimates for approval and get contracts signed. It does not write the documents for you: estimates and contracts are both PDFs you upload, from your own template, a scan or a file. Each is signed the same way, with fields you place, a private link for the client, an email code and an audit trail.",
        },
        {
          type: "screenshot",
          screen: "addFields",
          caption: "Placing Sign and Date signed fields for a client on an uploaded PDF in the Truss iPhone app.",
        },
        {
          type: "p",
          text: "When you upload an estimate, Truss asks for the job total and sets it on the job. There is no automatic conversion from estimate to contract: the contract is its own upload. If a signed estimate's total should become the contract total, Truss offers to copy it to the job. Invoices then bill against that total. Read more on [estimates and contracts](/estimates-and-contracts) and [change orders](/change-orders), which are on Pro and Business.",
        },
        {
          type: "p",
          text: "Truss has no separate quote type. A fixed-price quote is uploaded as an estimate. On the Free plan, estimates and contracts count toward the 3 documents you can send each month; invoices never count.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Is an estimate legally binding?",
      a: "Usually not on its own. An estimate is generally treated as an approximation. It can carry more weight if it states a fixed price and exact scope and the client signs it, so label it clearly and list your assumptions.",
    },
    {
      q: "What is the difference between a bid and a quote?",
      a: "Mostly the setting. \"Bid\" is common when several contractors compete for the same job, often commercial; \"quote\" is common for residential work. Both mean a firm price for a defined scope.",
    },
    {
      q: "Can I charge more than my estimate?",
      a: "Often, if the estimate was clearly an estimate and the extra cost comes from something it did not include. Tell the client as soon as you know, explain why, and get the change in writing before doing the work. Some states have their own rules on this.",
    },
    {
      q: "How long should a quote be valid?",
      a: "Long enough for the client to decide, short enough that material prices will not move much. Many contractors choose a period of a few weeks. Whatever you pick, print the expiry date on the quote.",
    },
    {
      q: "Do I need a contract if the client signed my estimate?",
      a: "It is wise to have one. A signed estimate shows agreement on price, but it rarely covers payment schedule, change handling, permits, warranty or cancellation. A short contract fills those gaps.",
    },
    {
      q: "Can Truss turn an estimate into a contract automatically?",
      a: "No. In Truss the contract is a separate PDF you upload. A signed estimate's total can be copied to the job, so your invoices bill against the right number.",
    },
  ],
  related: [
    "/estimates-and-contracts",
    "/e-signature",
    "/change-orders",
    "/guides/how-to-write-a-change-order",
    "/guides/is-an-electronic-signature-legally-binding",
    "/guides/deposits-and-progress-billing",
  ],
  updated: "2026-12-19",
  ogLine: "Estimate vs quote vs contract",
};

export default page;

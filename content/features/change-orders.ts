import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/change-orders",
  kind: "feature",
  title: "Change Order App for Contractors | Truss",
  description:
    "A change order app for contractors: propose a change order in a built-in form or upload your own, get it signed, and add it to the job total and invoices.",
  navLabel: "Change orders",
  blurb: "Write or upload a change order, get the client's signature, and carry the new price onto the job and its invoices.",
  eyebrow: "Change orders",
  h1: "Change orders, signed before the price changes",
  intro:
    "Write a change order in the app or upload your own, sign it, and send it to your client. Once everyone has signed, Truss adds it to the job total and helps you put it on an invoice.",
  hero: {
    screen: "changeOrder",
    caption: "A change order on iPhone that amends JOB-0009 and adds $425.00 for extra sealant, for a new job total of $2,160.00.",
  },
  steps: [
    {
      title: "Propose or upload",
      text: "Fill in the Propose change order form, or upload your own change order PDF and enter the amount as added work or a credit.",
    },
    {
      title: "Sign and send",
      text: "You sign first, then Truss emails your client a private signing link. You can also text it from your own phone.",
    },
    {
      title: "Your client signs",
      text: "The client confirms a code sent to their email and signs on any phone or computer, with no account.",
    },
    {
      title: "Apply it",
      text: "When everyone has signed, the job total changes and Truss offers to put the change on your invoices.",
    },
  ],
  sections: [
    {
      heading: "What is a change order?",
      blocks: [
        {
          type: "p",
          text: "A change order is a written agreement that changes a signed contract: the scope of work, the price, the schedule, or all three. Both the contractor and the client sign it, and it becomes part of the deal.",
        },
        {
          type: "p",
          text: "On a construction job, change orders come up when the client asks for more, when you find something behind a wall, or when a material is swapped. Getting the change in writing and signed before you do the extra work protects both sides: the client knows what it costs, and you have a record when the final bill comes.",
        },
        {
          type: "p",
          text: "For the parts every change order should include, read [how to write a change order](/guides/how-to-write-a-change-order).",
        },
      ],
    },
    {
      heading: "The change order form in Truss",
      blocks: [
        {
          type: "p",
          text: "Change orders are the one document Truss can write for you. Propose change order opens a short form on a job that has a signed contract, while the job is contracted or in progress. You fill in what changes, the price increase or decrease, an optional schedule change and any notes, and Truss turns it into a document ready to sign.",
        },
        {
          type: "p",
          text: "You can also upload a change order PDF on any open job and enter its amount as **Added work** or a **Credit**. Use this when your change order comes from your own paperwork or a supplier's form.",
        },
        {
          type: "table",
          caption: "Two ways to make a change order",
          head: ["", "Propose change order", "Upload a PDF"],
          rows: [
            ["When you can use it", "On a job with a signed contract, contracted or in progress", "On any open job"],
            ["What you enter", "What changes, price increase or decrease, schedule change, notes", "The PDF and an amount: added work or credit"],
            ["Who writes the document", "Truss, from your answers", "You"],
            ["Signing", "Same signing flow", "Same signing flow"],
          ],
        },
        {
          type: "p",
          text: "Each change order carries its job's number with a CO number added, so you can match it to its job months later.",
        },
      ],
    },
    {
      heading: "Change order template: use the built-in form or your own PDF",
      blocks: [
        {
          type: "p",
          text: "Truss does not offer a downloadable change order template, and it has no template library. The Propose change order form does the job of a template inside the app: the same questions every time, filled in for each change.",
        },
        {
          type: "p",
          text: "If you already have a change order template you like, keep using it. Fill it in, save it as a PDF, and upload it. On iPhone you can also scan a paper change order with the camera, which helps when the client signed a scope note on site and you want a clean record on the job.",
        },
      ],
    },
    {
      heading: "How a signed change order changes the job total",
      blocks: [
        {
          type: "p",
          text: "A change order counts toward the job total only when everyone has signed it. Until then the job total stays where it was. A change order the client declines, or one that was voided, never counts.",
        },
        {
          type: "p",
          text: "Say you agreed to sealcoat a driveway for $1,735, and the client then asks for an extra coat on a cracked section that needs $425 more sealant. You propose a change order for $425. When you and the client have both signed, the job total moves to $2,160, and the change is logged in the job's activity.",
        },
        {
          type: "p",
          text: "A change order can lower the price too. A credit change order reduces the job total, but never below $0. A signed change order cannot be voided, so if one was wrong, reverse it with an opposite change order.",
        },
        {
          type: "screenshot",
          screen: "home",
          caption: "Home in the Truss iPhone app: the earnings chart, outstanding and overdue totals, and an assigned task to sign a change order.",
        },
      ],
    },
    {
      heading: "From a signed change order to an invoice",
      blocks: [
        {
          type: "p",
          text: "A new price only matters if it reaches the bill. After a change order is signed, Apply change order asks how you want it on your [invoices](/invoicing), and Home lists it as a task until you do.",
        },
        {
          type: "list",
          items: [
            "**Add to a draft:** put it on an invoice you have not sent yet.",
            "**Bill the difference next:** include it in the next invoice you send.",
            "**Void and reissue:** replace an invoice you already sent with a new one that includes the change.",
            "**Credit:** for a price decrease, take it off what the client owes next.",
            "**Refund the difference:** for a price decrease on work already paid for, send money back.",
          ],
        },
        {
          type: "p",
          text: "The job's ledger then shows the new job total, what has been billed and what remains to bill, so nothing added by a change order gets left off the last invoice. See [payments](/payments) for how the ledger works.",
        },
      ],
    },
    {
      heading: "Change order software on Pro and Business",
      blocks: [
        {
          type: "p",
          text: "Change orders are part of Pro ($19.99 a month) and Business ($49.99 a month). Both include unlimited documents, teammates who can create and send change orders, and a 14-day free trial. The Free plan does not include change orders. See [pricing](/pricing) for yearly prices and extra users.",
        },
        {
          type: "p",
          text: "Change orders are signed the same way as your contracts, with an email code, consent to sign electronically, an audit trail and a certificate of completion. The details are on the [e-signature page](/e-signature).",
        },
      ],
    },
  ],
  faq: [
    {
      q: "What is a change order?",
      a: "A change order is a written, signed agreement that changes the scope, price or schedule of a contract after it was signed. Contractors use them so extra work, credits and new dates are agreed in writing before the work happens.",
    },
    {
      q: "Does Truss have a change order template?",
      a: "Not a downloadable one. Truss has a built-in Propose change order form that writes the document for you, or you can upload a change order PDF made from your own template.",
    },
    {
      q: "Do I need a signed contract before I can create a change order?",
      a: "For the built-in form, yes: Propose change order works on a job with a signed contract that is contracted or in progress. You can upload a change order PDF on any open job.",
    },
    {
      q: "When does a change order change the job total?",
      a: "Only once everyone has signed it. Declined and voided change orders never change the total.",
    },
    {
      q: "Can a change order reduce the price?",
      a: "Yes. Enter a price decrease in the form, or upload a change order as a credit. A credit cannot take the job total below $0.",
    },
    {
      q: "Can I cancel a change order after the client signs?",
      a: "No. A signed change order cannot be voided. To undo it, send a new change order for the opposite amount.",
    },
    {
      q: "Are change orders included in the Free plan?",
      a: "No. Change orders are a Pro and Business feature. Both plans start with a 14-day free trial.",
    },
  ],
  related: [
    "/guides/how-to-write-a-change-order",
    "/estimates-and-contracts",
    "/invoicing",
    "/e-signature",
    "/for/remodelers",
    "/pricing",
  ],
  updated: "2026-12-19",
  ogLine: "Change orders your clients sign",
};

export default page;

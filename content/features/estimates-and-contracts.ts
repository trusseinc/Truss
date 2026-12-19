import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/estimates-and-contracts",
  kind: "feature",
  title: "Estimate and Contract App for Contractors | Truss",
  description:
    "Send estimates for approval and contracts for signature from one job. Truss sets the job total from your estimate and files each document on the job.",
  navLabel: "Estimates and contracts",
  blurb: "Send your estimate and contract from the job, set the job total, and keep every paper for the job in one place.",
  eyebrow: "Estimates and contracts",
  h1: "Estimates and contracts, kept on the job they belong to",
  intro:
    "Upload your estimate and send it for approval, then upload the contract when the client says yes. Truss keeps both on the job with its total, change orders and invoices, and moves the job's status along for you.",
  hero: {
    screen: "job",
    caption: "The Driveway Sealcoat job on iPhone: job total, billed to date, paid net of refunds and remaining to bill, with its completed estimate and contract and an invoice.",
  },
  steps: [
    {
      title: "Create the job",
      text: "Add the client and a title. Truss numbers the job (JOB-0001, JOB-0002 and so on) and files everything for it in one place.",
    },
    {
      title: "Send the estimate",
      text: "Upload your estimate PDF and enter the job total. Your client approves it by signing from a private link.",
    },
    {
      title: "Send the contract",
      text: "Upload the contract as its own PDF. If the client signed an estimate, you can use its total as the contract total.",
    },
    {
      title: "Bill against the total",
      text: "Invoices, change orders and payments all add up against the job total, so you always see what is left to bill.",
    },
  ],
  sections: [
    {
      heading: "A contractor estimate app that sets the job total",
      blocks: [
        {
          type: "p",
          text: "In Truss an estimate is a PDF you upload to a job, plus one number: the job total. When you upload the estimate, Truss asks for that total and sets it on the job. Everything that follows, from the contract to the last invoice, is measured against it.",
        },
        {
          type: "p",
          text: "To send an estimate for approval, you sign it and send it, and your client approves by signing it from a private link on their phone or computer. If they would rather not, they can decline and give a reason, which Truss emails to you. Revise the PDF and send the new version.",
        },
        {
          type: "p",
          text: "The estimate carries the job number with -EST added, so the estimate for JOB-0012 reads JOB-0012-EST. It sits on the job's estimate card next to the contract card, where both are easy to find.",
        },
      ],
    },
    {
      heading: "How estimates, contracts and invoices connect",
      blocks: [
        {
          type: "p",
          text: "Each document in Truss is its own upload. An estimate does not turn into a contract, and neither one turns into an invoice. What links them is the job and its total.",
        },
        {
          type: "table",
          caption: "What each document does on a job",
          head: ["Document", "What you upload", "What Truss does with it"],
          rows: [
            ["Estimate", "Your estimate PDF and the job total", "Sets the job total and sends it for the client's signature"],
            ["Contract", "Your contract PDF", "Sends it for signature; a signed estimate's total can be used as the contract total"],
            ["Change order", "A built-in form or your own PDF (Pro and Business)", "Adds to or takes from the job total once everyone has signed"],
            ["Invoice", "Your invoice PDF, an amount and a due date", "Bills against the job total and takes payment"],
          ],
        },
        {
          type: "p",
          text: "This keeps your own paperwork in charge. Truss has no contract builder or templates, so the words in your contract are the ones you chose. If you're unsure which paper you need when, read [estimate vs quote vs contract](/guides/estimate-vs-quote-vs-contract).",
        },
      ],
    },
    {
      heading: "Construction contract signing from your phone",
      blocks: [
        {
          type: "p",
          text: "A contract goes out the same way as an estimate. Upload it, place the signature and date fields, sign it yourself, and send. Your client signs after you, and if there is a co-owner, they sign next in the order you set. The contract carries the job's number, so the paper and the job always match.",
        },
        {
          type: "screenshot",
          screen: "web-recipients",
          caption: "A contract waiting for the client's signature in the web app, with options to text the signing link to a phone number or copy it.",
        },
        {
          type: "p",
          text: "When the last person signs, everyone is emailed the signed PDF with a certificate of completion. For the signing details, see [e-signature](/e-signature), and for a start-to-finish walkthrough, read [how to get a contract signed online](/guides/how-to-get-a-contract-signed-online).",
        },
      ],
    },
    {
      heading: "Job management for contractors: the paperwork and the money",
      blocks: [
        {
          type: "p",
          text: "A Truss job holds the client, the title and number, the job total with its history, the estimate, the contract, change orders, invoices, credits, other documents, and an activity log of what happened and when.",
        },
        {
          type: "p",
          text: "The job's status moves on its own, so you don't keep it up to date by hand:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Draft:** the job is set up.",
            "**Estimating:** the estimate stage.",
            "**Contracted:** the contract stage.",
            "**In progress:** the job is under way.",
            "**Complete** or **Cancelled:** the job is closed out or called off.",
          ],
        },
        {
          type: "p",
          text: "Home pulls the open work together: documents waiting for you or for others, and tasks such as Need to sign and Upload contract. Truss is built around a job's papers and payments. It does not do payroll or expense tracking.",
        },
      ],
    },
    {
      heading: "Contractor document management: find any paper later",
      blocks: [
        {
          type: "p",
          text: "Every document is filed on a job and a client, so you can reach it from either. Search on Home looks across jobs, documents, invoices and clients at once.",
        },
        {
          type: "list",
          items: [
            "**Getting paper in:** scan pages with the iPhone camera, pick up to 30 photos to make one PDF, or choose a file up to 25 MB. In the web app you can drag a PDF onto the page.",
            "**Clients:** archive a client you no longer work with and restore them later. Clients are never deleted, and a sent document keeps the client's details as they were when it was sent.",
            "**Other documents:** permits, plans or anything else can go on the job as Other.",
            "**Your records:** the owner can export a zip of the company's data and files. Completed signed documents are kept for at least 7 years, even if the company is deleted.",
          ],
        },
      ],
    },
    {
      heading: "What it costs to send estimates and contracts",
      blocks: [
        {
          type: "p",
          text: "On the Free plan you can send 3 documents a month. A document counts in the month you first send it, and a voided one still counts. Resends and drafts are free, and invoices never count. Pro ($19.99 a month) and Business ($49.99 a month) send unlimited estimates and contracts, add change orders and teammates, and start with a 14-day free trial. See [pricing](/pricing).",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Can I turn an estimate into a contract or an invoice?",
      a: "No. Truss does not convert documents. Upload the contract as its own PDF, and use the signed estimate's total as the contract total if you want. Invoices are separate uploads that bill against the job total.",
    },
    {
      q: "How does a client approve an estimate?",
      a: "By signing it. After you sign, Truss emails your client a private link, they confirm a code sent to their email, and they sign on any phone or computer. They can also decline and tell you why.",
    },
    {
      q: "Does Truss have contract templates?",
      a: "No. Truss has no templates or contract builder. You upload the contract PDF you already use, then place the fields and send it.",
    },
    {
      q: "What if my client wants changes to the estimate before signing?",
      a: "They can decline it with a reason, and you get an email. Revise the estimate and upload the new PDF. Once the contract is signed, use a change order for changes instead.",
    },
    {
      q: "Do I have to update the job status myself?",
      a: "No. A job moves through Draft, Estimating, Contracted, In progress and Complete on its own. You can also close out or cancel a job.",
    },
    {
      q: "Do estimates and contracts count toward the Free plan's 3 documents?",
      a: "Yes. Each estimate, contract or other document counts in the month you first send it. Drafts and resends don't count, and invoices never do.",
    },
    {
      q: "Can I send an estimate from the job site?",
      a: "Yes. In the Truss iPhone app you can scan a paper estimate with the camera or pick a PDF from Files, enter the job total, sign and send it before you leave.",
    },
  ],
  related: [
    "/guides/estimate-vs-quote-vs-contract",
    "/e-signature",
    "/change-orders",
    "/invoicing",
    "/guides/how-to-get-a-contract-signed-online",
    "/for/general-contractors",
  ],
  updated: "2026-12-19",
  ogLine: "Estimates and contracts on every job",
};

export default page;

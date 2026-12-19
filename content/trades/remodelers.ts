import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/for/remodelers",
  kind: "trade",
  title: "Remodeling Contract and Invoice App | Truss",
  description:
    "A remodeling contract and invoice app for kitchens and baths: e-sign the contract, put scope changes in change orders, and bill the deposit and each draw.",
  navLabel: "Remodelers",
  blurb: "Signed remodeling contracts, change orders for what you find behind the walls, and deposits and draws billed by invoice.",
  eyebrow: "For remodelers",
  h1: "A remodeling contract and invoice app for kitchens and baths",
  intro:
    "Get the homeowner's signature on the estimate and the contract, put every mid-job change in a signed change order, and bill the deposit and each draw against the job total.",
  hero: {
    screen: "web-job",
    caption: "A kitchen remodel in the Truss web app: a $48,500 job total, what has been billed and paid, $28,500 remaining to bill, the contract waiting for signature, and Request payment.",
  },
  steps: [
    {
      title: "Upload the estimate",
      text: "Upload your estimate PDF and enter its total. Truss sets that as the job total and sends the estimate for the homeowner to sign.",
    },
    {
      title: "Send the contract",
      text: "Once the estimate is signed, upload the contract and send it to both homeowners. It bills against the same job total.",
    },
    {
      title: "Change orders as the job moves",
      text: "When the scope changes, the homeowner signs a change order and Truss updates the job total.",
    },
    {
      title: "Deposit, draws and the final invoice",
      text: "Bill each stage from the job with Request payment, and see what is paid and what is left to bill.",
    },
  ],
  sections: [
    {
      heading: "From the design meeting to a signed remodeling contract",
      blocks: [
        {
          type: "p",
          text: "A remodel usually starts with an estimate the homeowner wants to think about. In Truss you upload that estimate as a PDF and enter its total, which becomes the job total. The homeowner signs it from a link on their phone or computer, with no account to create. The estimate is numbered after the job, for example JOB-0022-EST.",
        },
        {
          type: "p",
          text: "Once the estimate is signed, you upload your contract as a separate PDF and send it. The contract bills against the job total you already set. Truss does not turn the estimate into a contract or an invoice for you: each one is your own document. If you are unsure which document does what, read [estimate vs quote vs contract](/guides/estimate-vs-quote-vs-contract).",
        },
        {
          type: "p",
          text: "Most kitchens and baths belong to two people. Add both homeowners as signers in the order you want. Each gets their own link and email code, and the second is emailed after the first signs.",
        },
      ],
    },
    {
      heading: "Scope changes mid-job: when the walls are open",
      blocks: [
        {
          type: "p",
          text: "Remodels change once demolition starts. The subfloor under the old sink base is soft, the homeowner decides on quartz instead of laminate, or a tile selection costs more than the contract assumed. Each of those is a change order, and the homeowner should sign it before the work is done.",
        },
        {
          type: "p",
          text: "On Pro and Business, Propose change order opens a form on the job: what changes, whether the price goes up or down and by how much, an optional schedule change, and notes. Truss shows the new job total as you type, then sends the change order through the same signing flow as the contract. If you already write change orders on your own form, upload that PDF with its amount instead. The [change orders](/change-orders) page covers both.",
        },
        {
          type: "list",
          items: [
            "**Hidden damage:** \"Replace 32 sq ft of water-damaged subfloor under the sink base,\" +$1,650.",
            "**Homeowner upgrade:** \"Change countertops from laminate to quartz,\" +$2,400, with a schedule change of one extra week for fabrication.",
            "**Homeowner-supplied item:** \"Homeowner will supply the bathroom vanity,\" a decrease of $720.",
          ],
        },
        {
          type: "p",
          text: "A signed contract is locked, so you never edit it to reflect a change. The job total moves only when everyone has signed the change order, and the activity log shows each step, for example the total going from $48,500 to $50,150.",
        },
      ],
    },
    {
      heading: "Deposits and progress draws on a remodel",
      blocks: [
        {
          type: "p",
          text: "Truss has no deposit setting. You request a deposit with an invoice, the same way you bill every draw after it. Here is a hypothetical $48,500 kitchen with the two price increases above.",
        },
        {
          type: "table",
          caption: "A hypothetical $48,500 kitchen remodel, billed in four invoices",
          head: ["Stage", "How the amount is set", "Invoice", "Job total at the time"],
          rows: [
            ["Deposit at contract signing", "10% chip", "$4,850.00", "$48,500"],
            ["Subfloor change order signed", "none", "none", "$50,150"],
            ["Quartz change order signed", "none", "none", "$52,550"],
            ["Draw at rough-in", "25% chip", "$13,137.50", "$52,550"],
            ["Draw when cabinets are set", "25% chip", "$13,137.50", "$52,550"],
            ["Final invoice", "Remaining balance chip", "$21,425.00", "$52,550"],
          ],
        },
        {
          type: "p",
          text: "Because the chips use the current job total, the draws after a change order include it automatically. You can also type any amount, for example a fixed sum written into your payment schedule. See [deposits and progress billing](/guides/deposits-and-progress-billing) for ways to set up a schedule.",
        },
      ],
    },
    {
      heading: "A remodeling invoice app that bills from your own PDFs",
      blocks: [
        {
          type: "p",
          text: "Each invoice is the PDF you already make, uploaded with an amount due, a due date and a memo such as Draw 2, rough-in. Truss emails the homeowner the PDF with a Pay with bank or card button, or you text the pay link from your own phone. After the due date passes, the invoice shows as Overdue.",
        },
        {
          type: "p",
          text: "Homeowners can pay by card or US bank account. If they pay by check, Zelle or another way, they can tap Already paid another way on the pay page to tell you, and you confirm it in Truss. You can also mark an invoice as paid yourself, including a partial payment.",
        },
      ],
    },
    {
      heading: "Credits and refunds when the scope shrinks",
      blocks: [
        {
          type: "p",
          text: "When money comes off a remodel, Truss gives you two tools. **Issue credit** puts a credit on the job, and it is applied as a negative line on the next invoice you send for that job. **Refund** sends money back on an invoice that has already been paid, in full or in part.",
        },
        {
          type: "p",
          text: "Take the vanity above. Once that $720 change order is signed, the job total drops by $720 and Truss asks how to apply it. If you have already billed for the vanity, issue a $720 credit so the next draw comes out $720 lower. If the job is already paid in full, refund the $720 instead: a card or bank refund goes back through Stripe, and a refund by check is recorded with how you returned it. Either way the homeowner gets a refund email. Truss's 1% fee and Stripe's fee on the original payment are not returned.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Can I take a deposit before a remodel starts?",
      a: "Yes. Send an invoice for the deposit from the job, using a percentage chip or a typed amount. Truss has no separate deposit setting, so the deposit is simply the first invoice.",
    },
    {
      q: "What if the homeowner wants to upgrade after signing the contract?",
      a: "Send a change order. On Pro and Business you can write one from the job or upload your own, and the job total updates once the homeowner signs it.",
    },
    {
      q: "Can I edit the remodeling contract after the homeowner signs?",
      a: "No. Sent and signed documents are locked so everyone has the same copy. Record changes in a change order instead.",
    },
    {
      q: "Does Truss track allowances for fixtures and finishes?",
      a: "No. There is no allowance feature. When a selection costs more than your contract allowed for, send a change order for the difference.",
    },
    {
      q: "Do homeowners get a login to see their remodel?",
      a: "No. There are no client accounts. Homeowners open each document or invoice from its own link, and can download the signed PDFs from there.",
    },
    {
      q: "Can a homeowner pay a draw by check?",
      a: "Yes. Mark the invoice as paid by check when it arrives. No Truss fee applies to payments you record yourself.",
    },
  ],
  related: [
    "/change-orders",
    "/guides/deposits-and-progress-billing",
    "/estimates-and-contracts",
    "/invoicing",
    "/guides/estimate-vs-quote-vs-contract",
  ],
  updated: "2026-12-19",
  ogLine: "Kitchens, baths and every change order",
};

export default page;

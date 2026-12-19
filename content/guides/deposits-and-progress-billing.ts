import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/guides/deposits-and-progress-billing",
  kind: "guide",
  title: "Deposits and Progress Billing for Contractors | Truss",
  description:
    "How do I bill a deposit? A guide to deposit invoices, progress billing by milestone or percentage, tracking what is left to bill, and change orders.",
  navLabel: "Deposits and progress billing",
  blurb: "How to take a deposit, split a job into progress payments, and keep track of what is left to bill.",
  eyebrow: "Guide",
  h1: "Deposits and progress billing: how contractors bill a job in stages",
  intro:
    "Most jobs of any size are paid in stages: a deposit before work starts, progress payments as the work moves, and a final payment at the end. This guide explains how to set that up and keep the numbers straight.",
  summary:
    "Bill a deposit with its own invoice once the contract is signed, then bill the rest in progress payments tied to milestones or percentages of the job total. Keep a running record of the job total, what you have billed, what has been paid and what is left to bill. When a signed change order moves the job total, the remaining balance moves with it.",
  hero: {
    screen: "web-job",
    caption:
      "A kitchen remodel in the Truss web app: a $48,500 job total, $20,000 billed to date, $15,000 paid and $28,500 remaining to bill.",
  },
  sections: [
    {
      heading: "How contractor deposits work",
      blocks: [
        {
          type: "p",
          text: "A deposit is the first payment on a job, collected after the client agrees to the work and before you start. It shows the client is committed, and it covers your early costs: materials, permits, a dumpster, or a crew you are turning away other work for.",
        },
        {
          type: "p",
          text: "The deposit should be written into the contract, not just mentioned on the phone. Say how much it is, when it is due, and what it pays for. If the job is cancelled, the contract should also say what part of the deposit you keep for materials already ordered or work already done.",
        },
        {
          type: "p",
          text: "A deposit is still an invoice. It needs an invoice number, an amount, a due date and a clear description such as \"Deposit on kitchen remodel per contract dated March 3.\" Treating it as a normal invoice keeps it in your records the same way as every other payment on the job.",
        },
        {
          type: "note",
          title: "General information, not legal advice",
          text: "Some states limit how large a deposit a contractor can take on a home-improvement job, or when it can be collected. Check your state's rules, or ask a lawyer or your licensing board, before you set your deposit amount.",
        },
      ],
    },
    {
      heading: "Typical deposit structures",
      blocks: [
        {
          type: "p",
          text: "There is no single right deposit. What fits depends on the size of the job, how much material you buy up front, and what your state allows. These are common ways contractors set it, shown as examples rather than rules.",
        },
        {
          type: "table",
          caption: "Common ways to set a deposit (examples)",
          head: ["Structure", "How it works", "Where it tends to fit"],
          rows: [
            ["Flat percentage", "A fixed share of the contract price, such as 10% or 25%", "Mid-size jobs with a steady mix of labor and material"],
            ["Materials deposit", "The cost of materials you must order before starting", "Jobs with expensive custom or special-order items, like cabinets or windows"],
            ["Fixed amount", "A set dollar figure, such as $500 to hold a date", "Small jobs, or reserving a spot on a busy schedule"],
            ["Deposit plus scheduled payments", "A deposit, then payments on set dates or milestones", "Long jobs that run several weeks or months"],
          ],
        },
        {
          type: "p",
          text: "Whichever you choose, make it simple to explain in one sentence. A client who understands the deposit pays it sooner and argues about it less.",
        },
      ],
    },
    {
      heading: "Progress billing by milestone or percentage",
      blocks: [
        {
          type: "p",
          text: "Progress billing means sending invoices as the job moves forward instead of one large bill at the end. It keeps cash coming in while you pay for labor and materials, and it limits how much you are owed at any one time if something goes wrong.",
        },
        {
          type: "h3",
          text: "Billing by milestone",
        },
        {
          type: "p",
          text: "Milestone billing ties each payment to a stage the client can see: demolition finished, rough-in inspected, cabinets installed, final walkthrough. It is easy for a homeowner to understand because each invoice matches something that happened on site.",
        },
        {
          type: "h3",
          text: "Billing by percentage",
        },
        {
          type: "p",
          text: "Percentage billing splits the job total into fixed shares, such as 25% at four points in the job. It is quick to set up and easy to check, but tie each percentage to a stage of work too, so the client knows when each bill is coming.",
        },
        {
          type: "p",
          text: "Say you sign a hypothetical $30,000 bathroom remodel. A milestone schedule might look like this:",
        },
        {
          type: "table",
          caption: "Example billing schedule for a $30,000 job",
          head: ["Stage", "Share", "Amount", "Remaining to bill after"],
          rows: [
            ["Deposit at signing", "10%", "$3,000", "$27,000"],
            ["Demolition and rough-in passed", "30%", "$9,000", "$18,000"],
            ["Tile and fixtures installed", "40%", "$12,000", "$6,000"],
            ["Final walkthrough", "Remaining balance", "$6,000", "$0"],
          ],
        },
        {
          type: "p",
          text: "Put the schedule in the contract. Then each invoice is a step the client already agreed to, not a surprise. For more on wording, see our guide to [contractor payment terms](/guides/contractor-payment-terms-explained).",
        },
      ],
    },
    {
      heading: "Tracking billed vs remaining to bill",
      blocks: [
        {
          type: "p",
          text: "Once a job has more than two invoices, you need a running tally. Four numbers tell you where any job stands:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Job total:** the contract price plus any signed change orders.",
            "**Billed to date:** the sum of every invoice you have sent on the job.",
            "**Paid:** what the client has actually paid, less any refunds.",
            "**Remaining to bill:** the job total minus what you have billed. This is what you still have the right to invoice.",
          ],
        },
        {
          type: "p",
          text: "Billed minus paid is what the client owes you today. Remaining to bill is what is still to come. Mixing the two up is how contractors end up under-billing at the end of a job, or sending a final invoice that does not match the contract.",
        },
        {
          type: "p",
          text: "Check the numbers before every invoice. If the remaining amount does not match what you expect, stop and find the difference before the client does.",
        },
      ],
    },
    {
      heading: "What happens to progress billing when there is a change order",
      blocks: [
        {
          type: "p",
          text: "A change order changes the job total. If the client adds $2,000 of work, the job total goes up by $2,000 and so does the amount remaining to bill. A credit change order does the opposite.",
        },
        {
          type: "p",
          text: "Get the change order signed before you do the extra work, then decide how to bill it. Common choices are to add it to the next progress invoice, bill it on its own invoice, or spread it over the remaining payments. Write down which one you chose on the change order itself, so the client is not left guessing. Our guide on [how to write a change order](/guides/how-to-write-a-change-order) covers what to include.",
        },
        {
          type: "p",
          text: "If you bill by percentage, decide whether the percentages apply to the original contract price or the new total. Applying them to the new total is usually clearer: the final payment then picks up whatever is left.",
        },
      ],
    },
    {
      heading: "How to bill a deposit and progress payments in Truss",
      blocks: [
        {
          type: "p",
          text: "Truss is one option for running this on your phone or computer. There is no separate deposit setting. You bill a deposit the same way as any other payment: with an ordinary invoice, or with **Request payment** on the job, where you pick 10%, 25% or 50% of the job total, Remaining balance, or type an amount.",
        },
        {
          type: "p",
          text: "Each job keeps its own ledger: **Job total**, **Billed to date**, **Paid** (net of refunds) and **Remaining to bill**. Your client gets the invoice by email with a button to pay by card or bank, and you can also text them the link from your own phone. On a team, only the owner can request payment.",
        },
        {
          type: "screenshot",
          screen: "job",
          caption:
            "A driveway sealcoat job on iPhone: job total, billed to date, paid and remaining to bill, with Request payment and the job's estimate, contract and invoice.",
        },
        {
          type: "p",
          text: "When a [change order](/change-orders) has been signed by everyone, Truss adds it to the job total, so the remaining amount updates on its own. Change orders are on Pro and Business. Card and bank payments carry a 1% Truss fee plus Stripe's fees, paid by you; see [invoicing](/invoicing) and [pricing](/pricing) for the details.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "How do I bill a deposit?",
      a: "Send the deposit as its own invoice once the contract is signed. Give it a number, the amount, a due date and a line that ties it to the contract, such as \"Deposit per contract dated March 3.\" Then record it against the job like any other payment.",
    },
    {
      q: "Should a deposit invoice be separate from the contract?",
      a: "Yes. The contract says the deposit is owed; the deposit invoice asks for it. Keeping them separate gives you a clean payment record and lets the client pay from the invoice without digging through the contract.",
    },
    {
      q: "Is a deposit the same as a retainer?",
      a: "Not usually. Contractors use \"deposit\" for the first payment toward the contract price, which is credited against the total. A retainer more often means money held for future work. Use whichever word your contract defines, and use it consistently.",
    },
    {
      q: "What is the difference between progress billing and milestone billing?",
      a: "Milestone billing is one kind of progress billing. Progress billing is any system of invoicing in stages; milestone billing ties each stage to a specific piece of finished work, while percentage billing splits the total into fixed shares.",
    },
    {
      q: "What should I do if a client pays less than the deposit invoice?",
      a: "Record the partial payment, then follow up with a short, specific note stating the balance due on that invoice. Do not start work the contract says depends on the full deposit until it is paid, and tell the client that plainly.",
    },
    {
      q: "Is there a progress billing app for contractors?",
      a: "Several apps handle staged invoices. Look for one that keeps a job total, shows billed and remaining amounts, and updates the total when a change order is signed. Truss does this with Request payment and a ledger on each job.",
    },
    {
      q: "Can my client choose how much to pay online?",
      a: "In Truss, no. An online card or bank payment pays the invoice's remaining balance. To split a payment, send separate invoices; payments made another way, like a check, can be recorded as partial.",
    },
  ],
  related: [
    "/invoicing",
    "/payments",
    "/change-orders",
    "/guides/contractor-payment-terms-explained",
    "/guides/how-to-invoice-as-a-contractor",
    "/guides/how-to-get-paid-faster-as-a-contractor",
  ],
  updated: "2026-12-19",
  ogLine: "Deposits and progress billing",
};

export default page;

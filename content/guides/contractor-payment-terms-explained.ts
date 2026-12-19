import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/guides/contractor-payment-terms-explained",
  kind: "guide",
  title: "Contractor Payment Terms Explained | Truss",
  description:
    "Contractor payment terms explained: due on receipt, net 15, net 30, deposits, progress and final payments, late fees, and writing them into a contract.",
  navLabel: "Payment terms explained",
  blurb: "Due on receipt, net 15, net 30, deposits, progress and final payments, and late fees, compared.",
  eyebrow: "Guide",
  h1: "Contractor payment terms explained",
  intro:
    "Payment terms are the part of your contract that says when the client pays, how much at each stage, and what happens if they pay late. Clear terms, written down before work starts, head off most payment arguments.",
  summary:
    "Payment terms have two parts: the schedule (a deposit, progress payments, a final payment) and how long the client has to pay each invoice (due on receipt, net 15, net 30). A common setup for homeowner work is a deposit at signing, progress payments at visible milestones and a final payment at completion, each due on receipt or within a short window. Net 30 is more common with commercial clients. Write the schedule, the payment window and any late fee into the contract, and check your state's rules on deposits and late charges.",
  hero: {
    screen: "web-home",
    caption: "The Truss web app's Home screen, with earnings, what is outstanding and overdue, and documents waiting for signature.",
  },
  sections: [
    {
      heading: "What are contractor payment terms?",
      blocks: [
        {
          type: "p",
          text: "Contractor payment terms are the rules for how and when you get paid on a job. They belong in the contract, and every invoice you send should follow them.",
        },
        {
          type: "p",
          text: "Think of them in two layers. The **payment schedule** says when you can send an invoice and for how much: a deposit at signing, payments as work progresses, and a final payment. The **invoice terms** say how long the client has to pay each invoice once it arrives, for example due on receipt or net 15.",
        },
        {
          type: "p",
          text: "Good terms also cover how the client can pay, what happens to the price when the scope changes, and what happens if a payment is late.",
        },
      ],
    },
    {
      heading: "Due on receipt, net 15 and net 30 compared",
      blocks: [
        {
          type: "p",
          text: "These terms say how many days the client has to pay after the invoice date. Here is how the common ones compare.",
        },
        {
          type: "table",
          caption: "Common contractor payment terms",
          head: ["Term", "When payment is due", "Often used for", "Watch out for"],
          rows: [
            ["Due on receipt", "When the client receives the invoice", "Homeowner jobs, small jobs, deposits", "Some clients read it as \"soon\"; give a date too"],
            ["Net 7", "7 days after the invoice date", "Progress payments on homeowner jobs", "Short enough to keep cash moving, long enough to be fair"],
            ["Net 15", "15 days after the invoice date", "Repeat clients, small commercial work", "Two weeks of your money on loan to the client"],
            ["Net 30", "30 days after the invoice date", "Commercial clients, property managers", "A month or more before cash arrives; plan for it"],
            ["2/10 net 30", "Full amount in 30 days, or 2% off if paid within 10", "Commercial clients who pay early for a discount", "The discount comes out of your margin"],
            ["Deposit", "At signing, before work starts", "Materials, scheduling, custom orders", "Some states cap deposits on home improvement work"],
            ["Progress payment", "At each milestone in the contract", "Jobs longer than a few weeks", "Tie it to finished work, not dates"],
            ["Final payment", "At completion, as the contract defines it", "Every job", "Define \"complete\" so it can't be argued"],
          ],
        },
        {
          type: "h3",
          text: "How the days are counted",
        },
        {
          type: "p",
          text: "Net terms are usually counted in calendar days from the invoice date, not the day the client opens it. To avoid any argument, print the actual due date on each invoice. \"Due June 14\" is clearer than \"net 15\".",
        },
        {
          type: "h3",
          text: "Which window to use",
        },
        {
          type: "p",
          text: "For homeowners, a short window such as due on receipt or net 7 is normal and easy to explain. Commercial clients often run payables on a fixed cycle and may insist on net 30 or longer. If you accept longer terms, price the wait into the job and make sure your own bills can be paid in the meantime.",
        },
      ],
    },
    {
      heading: "Deposits, progress payments and final payment",
      blocks: [
        {
          type: "h3",
          text: "Deposits",
        },
        {
          type: "p",
          text: "A deposit is paid at signing, before work starts. It commits the client, holds their place in your schedule, and covers materials you order for their job. Size it to those costs, and say in the contract that it is credited toward the contract price. Some states limit how much a home improvement contractor can collect up front, so check your state's rules first.",
        },
        {
          type: "h3",
          text: "Progress payments",
        },
        {
          type: "p",
          text: "Progress payments split the contract price into stages tied to milestones, such as rough-in complete or cabinets installed. Milestones the client can see are easier to agree on than dates, which slip with weather and inspections. Aim to stay slightly ahead of your costs, so you are never financing the client's job.",
        },
        {
          type: "p",
          text: "When a change order is signed, its amount is usually added to the next progress payment and to the contract total. Spell that out in the contract so the client expects it. See [how to write a change order](/guides/how-to-write-a-change-order).",
        },
        {
          type: "h3",
          text: "Final payment",
        },
        {
          type: "p",
          text: "The final payment is due when the work is complete, and the contract should say what complete means: substantial completion, a final inspection, a walkthrough, or the punch list finished. Keep the final payment in proportion to the work left at the end. On commercial jobs, a percentage called retainage is often withheld from each progress payment until completion, and the contract should say when it is released.",
        },
      ],
    },
    {
      heading: "Late fees on contractor invoices",
      blocks: [
        {
          type: "p",
          text: "You can usually charge a late fee only if the contract says so before the work starts. Adding one to an invoice the client never agreed to tends to start an argument rather than end one.",
        },
        {
          type: "list",
          items: [
            "**Check your state's rules first.** States limit interest and late charges, and consumer protection rules can apply to homeowner contracts.",
            "**Put it in the contract.** State the rate or flat amount, when it starts (for example 10 days after the due date), and how often it applies.",
            "**Apply it consistently.** A fee you waive for some clients and not others is hard to defend.",
            "**Bill it separately.** A clear, separate invoice for the late fee keeps it from confusing the main balance.",
          ],
        },
        {
          type: "p",
          text: "A short due window, a pay link on every invoice and a quick phone call often do more to get you paid on time than a late fee. There are more ideas in [how to get paid faster as a contractor](/guides/how-to-get-paid-faster-as-a-contractor).",
        },
        {
          type: "note",
          title: "General information, not legal or financial advice",
          text: "Rules on deposits, late fees, interest and payment terms differ by state and by type of client. Ask a lawyer or accountant in your state before you set or enforce them.",
        },
      ],
    },
    {
      heading: "How to choose payment terms for your jobs",
      blocks: [
        {
          type: "p",
          text: "Choose terms that keep your cash ahead of your costs and that your clients can follow without confusion. These questions help:",
        },
        {
          type: "list",
          items: [
            "**How big and how long is the job?** A one-day repair can be due on receipt. A three-month remodel needs a deposit and several progress payments.",
            "**When do your costs land?** If you buy most materials in week one, the deposit and first payment should cover them.",
            "**Who is the client?** Homeowners usually pay one invoice at a time. Commercial clients may have fixed pay cycles you need to plan around.",
            "**What can you afford to wait for?** Every day of net terms is a day you carry the cost of labor and materials.",
            "**What does your state allow?** Deposit limits and late-charge rules can decide some choices for you.",
          ],
        },
      ],
    },
    {
      heading: "Writing payment terms into the contract",
      blocks: [
        {
          type: "p",
          text: "Put the full payment terms in the contract, in plain words, before anyone signs. A clear payment section usually covers these points:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "The contract price.",
            "The payment schedule: each payment, its amount or percentage, and the milestone that triggers it.",
            "The payment window for each invoice, for example \"due within 7 days of the invoice date\".",
            "Accepted payment methods. If you plan to pass card fees on to clients, check your state's rules and your card processor's terms first.",
            "How signed change orders are billed.",
            "Any late fee, with its amount, when it starts and how often it applies.",
            "What counts as completion for the final payment.",
            "What you may do if a payment is late, such as pausing work after written notice, where your state allows it.",
          ],
        },
        {
          type: "p",
          text: "Then make every invoice match the contract. If an invoice says something different from the contract, the client will ask which one is right. Our [contractor invoicing guide](/guides/how-to-invoice-as-a-contractor) covers what each invoice should show.",
        },
      ],
    },
    {
      heading: "Setting due dates in Truss",
      blocks: [
        {
          type: "p",
          text: "In Truss, you set each invoice's due date with a date picker, and it defaults to 14 days after today. There are no net-term presets, so to use net 30, pick the date 30 days after the invoice date. After the due date passes, the invoice shows Overdue.",
        },
        {
          type: "screenshot",
          screen: "web-invoice",
          caption: "An invoice in the Truss web app issued Dec 1 and due Dec 15, now marked overdue, with a Mark as paid button.",
        },
        {
          type: "p",
          text: "For a payment schedule, **Request payment** on a job bills 10%, 25% or 50% of the job total, the remaining balance, or an amount you type, so a deposit or progress payment is an ordinary invoice. Signed change orders are added to the job total. Truss has no late-fee feature and sends no automatic reminders, so you follow up yourself with Resend or a text. See [invoicing in Truss](/invoicing).",
        },
      ],
    },
  ],
  faq: [
    {
      q: "What are net 15 and net 30 terms?",
      a: "Net 15 means the full invoice amount is due 15 days after the invoice date, and net 30 means it is due 30 days after. They are usually counted in calendar days. Print the actual due date on the invoice so the client doesn't have to count.",
    },
    {
      q: "What does due on receipt mean on an invoice?",
      a: "It means the client should pay as soon as they receive the invoice. In practice clients read it as \"pay now\", which works well for small jobs and deposits. Add a calendar date as well so there is a clear point when it becomes overdue.",
    },
    {
      q: "Is a deposit part of the contract price?",
      a: "Usually, yes. A deposit is normally an advance on the contract price, credited against the total, not an extra charge. Say so in the contract and show it as a payment received on later invoices, and check your state's rules on how much you can collect before work starts.",
    },
    {
      q: "Can a contractor charge interest or a late fee on an unpaid invoice?",
      a: "Usually only if the contract allows it and the amount follows your state's limits. Write the fee into the contract before work starts, state when it begins, and apply it the same way to every client.",
    },
    {
      q: "Should progress payments be tied to dates or milestones?",
      a: "Milestones, in most cases. Dates slip with weather, inspections and material delays, while a finished milestone is something the client can see. Use dates only for long jobs with steady monthly progress.",
    },
    {
      q: "Can I set net 30 terms in Truss?",
      a: "Not as a preset. Truss sets each invoice's due date with a date picker that defaults to 14 days after today, so for net 30 you pick the date 30 days after the invoice date. The invoice shows Overdue once that date passes.",
    },
    {
      q: "When is the final payment due on a construction job?",
      a: "When the work is complete as the contract defines it, often after a final walkthrough or inspection. Define completion in the contract, and agree how small punch-list items are handled so they don't hold up the whole payment.",
    },
  ],
  related: [
    "/guides/how-to-invoice-as-a-contractor",
    "/guides/deposits-and-progress-billing",
    "/guides/how-to-get-paid-faster-as-a-contractor",
    "/invoicing",
    "/payments",
    "/estimates-and-contracts",
  ],
  updated: "2026-12-19",
  ogLine: "Contractor payment terms explained",
};

export default page;

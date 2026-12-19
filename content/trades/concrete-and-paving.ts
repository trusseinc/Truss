import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/for/concrete-and-paving",
  kind: "trade",
  title: "Concrete Contract and Paving Invoice App | Truss",
  description:
    "A concrete contract app and paving invoice app for driveways, patios and sealcoating: signed estimates, change orders after excavation, card or bank pay.",
  navLabel: "Concrete and paving",
  blurb: "Contracts signed before the pour, change orders when the square footage moves, and invoices for every driveway and sealcoat job.",
  eyebrow: "For concrete and paving",
  h1: "A concrete contract and paving invoice app for flatwork and sealcoating",
  intro:
    "Get the contract signed before you pour, put square-footage changes found after excavation on a signed change order, and invoice each driveway, patio and sealcoat job from your phone or a computer.",
  hero: {
    screen: "job",
    caption: "A Driveway Sealcoat job in the Truss iPhone app: job total, billed to date, paid net of refunds and remaining to bill, with its completed estimate and contract and an invoice.",
  },
  steps: [
    {
      title: "Upload the estimate",
      text: "Upload your concrete or paving estimate PDF, enter the price, and Truss sets the job total.",
    },
    {
      title: "Sign before the pour",
      text: "Send the contract with initials on every page. You sign first, then the property owner signs from a private link.",
    },
    {
      title: "Change orders on site",
      text: "When excavation changes the scope, write a change order on your phone and get it signed before the forms go in.",
    },
    {
      title: "Invoice and get paid",
      text: "Bill the deposit and the balance with Request payment. Clients pay by card or bank, or you record their check.",
    },
  ],
  sections: [
    {
      heading: "Concrete estimate app: quote what you can see, and say so",
      blocks: [
        {
          type: "p",
          text: "A concrete or paving estimate is priced on what is visible before the old surface comes out. That is why the estimate's assumptions matter as much as its price. Truss does not calculate square footage, yardage or material, and it does not build the estimate. You write it in your own format and upload the PDF.",
        },
        {
          type: "p",
          text: "A clear flatwork estimate usually states the area, thickness, reinforcement, finish and what happens to the old material. It also states what the price assumes about the ground underneath. When the estimate says \"price assumes the existing base is usable\", a soft spot found after tear-out is plainly new work, and a change order is easy to explain.",
        },
        {
          type: "p",
          text: "Upload the PDF as an estimate and enter the price. Truss puts it on the job as the job total and, once the client signs, the signed estimate sits on the job next to everything else. Read [estimate vs quote vs contract](/guides/estimate-vs-quote-vs-contract) for how the three differ.",
        },
      ],
    },
    {
      heading: "A concrete contract the client signs before the pour",
      blocks: [
        {
          type: "p",
          text: "Concrete is hard to undo, so get the contract signed before the truck is scheduled. Upload your contract PDF as a contract on the job. Place an **initials** field on the first page and copy it to every page, add **checkboxes** for the owner's responsibilities, such as keeping vehicles off the driveway until you say it is ready, and finish with **signature** and **date signed** fields.",
        },
        {
          type: "p",
          text: "You sign first with your saved signature. The property owner then gets an email with a private link, confirms a 6-digit code, and signs on any phone or computer. If you are standing in the driveway together, they can sign on their own phone while you wait. When everyone has signed, each signer gets the sealed PDF with a certificate of completion attached. The [e-signature](/e-signature) page covers the details.",
        },
      ],
    },
    {
      heading: "When square footage changes after excavation",
      blocks: [
        {
          type: "p",
          text: "Flatwork changes most often once the old slab or asphalt is out. The base is soft and needs more gravel, a root needs cutting out, or the owner sees the forms and wants the apron wider. Each of those changes the price, and each belongs on a signed change order before you pour.",
        },
        {
          type: "p",
          text: "Say you quote $14,400 to replace a 600-square-foot driveway. After tear-out, one section needs two more inches of compacted base, and the owner asks to widen the apron by 60 square feet. On Pro or Business, tap **Propose change order** on the job, describe what changes, enter the price increase, add a schedule change if the pour moves, and send it.",
        },
        {
          type: "table",
          caption: "Hypothetical change orders on a $14,400 driveway replacement",
          head: ["Change", "Price", "Schedule"],
          rows: [
            ["Extra 2 inches of compacted base over the soft section", "+$1,150", "+1 day"],
            ["Apron widened by 60 square feet", "+$1,440", "No change"],
            ["New job total, once both are signed", "$16,990", ""],
          ],
        },
        {
          type: "p",
          text: "A change order is added to the job total only after everyone has signed it. A declined or voided one never counts. Smaller jobs work the same way: in the screenshot below, a sealcoat job's change order adds $425 for extra sealant and brings the total to $2,160.",
        },
        {
          type: "screenshot",
          screen: "changeOrder",
          caption: "A change order in the Truss iPhone app amending JOB-0009: $425.00 for extra sealant, new total $2,160.00.",
        },
      ],
    },
    {
      heading: "Billing flatwork: deposit, pour day and the balance",
      blocks: [
        {
          type: "p",
          text: "Concrete jobs are often billed in two or three parts, because materials and equipment are committed before the pour. Truss has no deposit setting; each part is an invoice made with **Request payment** on the job, which offers 10%, 25%, 50%, the remaining balance or a typed amount.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "At signing: 25% of $14,400, or $3,600.",
            "After both change orders are signed: **Apply change order** lets you bill the $2,590 difference next.",
            "After the final finish and cleanup: Remaining, which bills whatever is left of the $16,990.",
          ],
        },
        {
          type: "p",
          text: "Our guide to [deposits and progress billing](/guides/deposits-and-progress-billing) covers other ways to split a job.",
        },
      ],
    },
    {
      heading: "Paving invoice app for a season of sealcoating",
      blocks: [
        {
          type: "p",
          text: "Sealcoating and crack filling are the opposite of a pour: many jobs, each worth a few hundred to a few thousand dollars, often done in a single visit. Give each driveway or lot its own job so its estimate, invoice and payment stay together, and keep repeat clients in your client list for next season.",
        },
        {
          type: "p",
          text: "When the job is done, upload the invoice PDF, enter the amount and due date, and send it. The homeowner can pay by card or bank from the link. A property manager who pays by check can mail it as usual, and you **Mark as paid** with Check when it arrives. Truss charges no fee on payments you record that way, only 1% on card and bank payments made through the link.",
        },
        {
          type: "p",
          text: "Invoices past their due date show as Overdue on Home. Truss does not send reminders, so resend the invoice or text the link when a lot owner is late. See [invoicing](/invoicing) for the full invoice flow.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "How do I charge for extra base material found after excavation?",
      a: "Write a change order for the added material and labor and get it signed before you pour. In Truss, Propose change order on the job records what changes, the price and any schedule change, and the client signs it from a link.",
    },
    {
      q: "Does Truss calculate square footage or yards of concrete?",
      a: "No. Truss has no takeoff or material calculator. You price the job in your own estimate and upload it; Truss handles the signing, the job total, invoices and payments.",
    },
    {
      q: "Can the property owner sign the concrete contract on site?",
      a: "Yes. After you sign, Truss emails the owner a private link. They confirm a code from that email and sign on their own phone, so you can wait while they do it.",
    },
    {
      q: "Does a change order update the job total right away?",
      a: "Only once everyone has signed it. Until then the job total stays as it was, and a declined or voided change order never counts.",
    },
    {
      q: "Can I lower the price if the owner drops part of the work?",
      a: "Yes, with a credit change order on Pro or Business. It lowers the job total once signed, though never below $0. If they already paid for that work, Truss can credit it on the next invoice or refund the difference.",
    },
    {
      q: "Can a commercial client pay a paving invoice by check?",
      a: "Yes. Send the invoice as usual, and when the check arrives, mark the invoice as paid by check. The 1% Truss fee applies only to card and bank payments made through the link.",
    },
  ],
  related: ["/change-orders", "/estimates-and-contracts", "/guides/how-to-write-a-change-order", "/invoicing", "/iphone-app"],
  updated: "2026-12-19",
  ogLine: "Concrete and paving contracts",
};

export default page;

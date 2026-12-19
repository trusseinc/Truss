import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/guides/how-to-invoice-as-a-contractor",
  kind: "guide",
  title: "How to Invoice as a Contractor: What to Include | Truss",
  description:
    "How to invoice as a contractor: what a contractor invoice should include, when to send it, deposit and progress invoices, and sending from your phone.",
  navLabel: "Invoicing as a contractor",
  blurb: "What goes on a contractor invoice, when to send deposit, progress and final invoices, and how to follow up.",
  eyebrow: "Guide",
  h1: "How to invoice as a contractor",
  intro:
    "A contractor invoice tells the client what they owe, for which work, by what date and how to pay. Send it the day a billing point in your contract is reached, and follow up yourself the day it goes overdue.",
  summary:
    "Every contractor invoice needs your business details, the client, the job, a unique invoice number, the invoice date, a due date, what the invoice covers and the amount due, plus the ways the client can pay. Invoice at the points your contract names: a deposit invoice at signing, progress invoices at milestones, and a final invoice at completion. Send it the same day from your phone by email or text, with a link to pay if you take cards or bank payments, and follow up when it passes the due date.",
  hero: {
    screen: "web-invoice",
    caption: "Invoice INV-0001 for $5,000 in the Truss web app, issued Dec 1, due Dec 15 and now marked overdue.",
  },
  sections: [
    {
      heading: "What to put on a contractor invoice",
      blocks: [
        {
          type: "p",
          text: "A contractor invoice should let the client pay it without calling you with questions. That means it answers who, what, how much, by when and how. Use this list as a checklist for your own invoice layout.",
        },
        {
          type: "table",
          caption: "What a contractor invoice should include",
          head: ["Item", "What to write", "Why it matters"],
          rows: [
            ["Your business", "Business name, address, phone, email, and your license number if your state requires it on paperwork", "The client knows who is billing them and how to reach you"],
            ["Client", "The client's name and billing address", "It goes to the person responsible for paying"],
            ["Job", "Job name or number, job address, and the contract it falls under", "Ties the bill to the agreed work"],
            ["Invoice number", "A unique number, in sequence, such as 0001, 0002", "Makes each invoice easy to find and refer to"],
            ["Invoice date", "The date you issue it", "Starts the clock on the payment window"],
            ["Due date", "An actual calendar date", "Removes any doubt about when payment is late"],
            ["What it covers", "The milestone, percent complete or work done, plus any signed change orders included", "The client can check it against the contract"],
            ["Amount due", "This invoice's amount, payments already received, and the balance due now", "One clear number to pay"],
            ["How to pay", "Check payee and mailing address, bank or app details, or a link to pay by card or bank", "Removes the easiest excuse for paying late"],
          ],
        },
        {
          type: "p",
          text: "Write the due date as a date, such as \"Due May 15\", even if your contract uses terms like net 15. Plenty of homeowners don't know what net 15 means, and a date can't be misread. The [payment terms guide](/guides/contractor-payment-terms-explained) explains the common terms.",
        },
        {
          type: "p",
          text: "Sales tax on labor and materials depends on your state and the type of work. If you aren't sure whether to charge it, ask your accountant before you send your first invoice, not after.",
        },
      ],
    },
    {
      heading: "When to invoice: deposit, progress and final invoices",
      blocks: [
        {
          type: "p",
          text: "Invoice when your contract says you can, and not a day later. The contract's payment schedule should name each billing point, and each one is a reason to send an invoice that same day.",
        },
        {
          type: "h3",
          text: "Deposit invoice",
        },
        {
          type: "p",
          text: "A deposit invoice bills the amount due at signing, before work starts, often to cover materials and scheduling. Send it with or right after the signed contract, and say on it that the deposit is credited toward the contract price. Some states limit how much a home improvement contractor can collect up front, so check your state's rules before you set the amount.",
        },
        {
          type: "h3",
          text: "Progress invoices",
        },
        {
          type: "p",
          text: "Progress invoices bill part of the contract price as the job reaches set milestones. Tie each one to something the client can see, like \"framing complete\", rather than a date. Show the contract total, what has been billed so far, this invoice, and what remains, so the client can follow along.",
        },
        {
          type: "table",
          caption: "Example progress billing on a $40,000 addition (hypothetical)",
          head: ["Invoice", "Billing point", "Amount", "Billed to date"],
          rows: [
            ["1", "Deposit at signing (10%)", "$4,000", "$4,000"],
            ["2", "Foundation complete (25%)", "$10,000", "$14,000"],
            ["3", "Framing and roof complete (25%)", "$10,000", "$24,000"],
            ["4", "Drywall complete (25%)", "$10,000", "$34,000"],
            ["5", "Final, after walkthrough (15%)", "$6,000", "$40,000"],
          ],
        },
        {
          type: "p",
          text: "Add each signed change order to the next progress invoice and to the contract total, so the running numbers stay right. There is more on schedules like this in [deposits and progress billing](/guides/deposits-and-progress-billing).",
        },
        {
          type: "h3",
          text: "Final invoice",
        },
        {
          type: "p",
          text: "Send the final invoice when the work is complete as your contract defines it, usually after a walkthrough. It should list the contract price, every signed change order and credit, all payments received, and the final balance.",
        },
        {
          type: "screenshot",
          screen: "job",
          caption: "A job in the Truss iPhone app showing the job total, billed to date, paid net of refunds and remaining to bill, with a Request payment button.",
        },
      ],
    },
    {
      heading: "How to send an invoice from your phone",
      blocks: [
        {
          type: "p",
          text: "You can send an invoice from your phone before you leave the driveway. Sending it on the spot, while the finished work is in front of the client, is a habit worth building.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Make the invoice as a PDF, from a template you keep in a word processor or invoicing app. Name the file with the invoice number and job.",
            "Check the numbers: amount, payments received, balance due and due date.",
            "Email it to the person who pays, with the invoice number and job in the subject line.",
            "In the message, say the amount and the due date in one sentence, and include a link to pay if you take cards or bank payments.",
            "Text the client to say it's on its way, especially if they don't check email often.",
          ],
        },
        {
          type: "p",
          text: "Open the invoice on your own phone first. If you can't read it there, your client can't either.",
        },
      ],
    },
    {
      heading: "Getting paid: payment methods and fees",
      blocks: [
        {
          type: "p",
          text: "The more ways a client can pay, the fewer reasons they have to wait. Checks, cash and payment apps cost you nothing in fees but depend on the client acting and on you collecting. Card and bank payments online cost a fee, but the client can pay from the invoice link in a minute.",
        },
        {
          type: "p",
          text: "Under Stripe's standard US pricing as of December 2026, cards cost 2.9% + 30¢ per payment and ACH bank payments cost 0.8%, capped at $5. On a $5,000 invoice that is $145.30 by card or $5 by bank, so on large invoices it is worth encouraging bank payment. Bank payments take several business days to clear.",
        },
      ],
    },
    {
      heading: "Following up on unpaid invoices",
      blocks: [
        {
          type: "p",
          text: "Follow up on a schedule, and do it yourself. A late payment is often a forgotten email rather than a refusal, and a polite reminder is usually all it takes.",
        },
        {
          type: "list",
          items: [
            "**A day or two before the due date:** a short, friendly note with the amount, the due date and the pay link.",
            "**On the day it goes overdue:** resend the invoice and ask when they plan to pay.",
            "**A week overdue:** call. A phone call gets answers an email doesn't.",
            "**Still unpaid:** follow what your contract says about late payment, in writing, and keep a record of every contact.",
          ],
        },
        {
          type: "p",
          text: "If a bill stays unpaid on a construction job, your state's mechanics lien law may give you a remedy. Lien deadlines and notice rules are strict and differ by state, so talk to a construction lawyer early rather than late.",
        },
        {
          type: "note",
          title: "General information, not legal advice",
          text: "Rules on deposits, sales tax, late charges and liens vary by state. Check your state's rules, or ask a lawyer or accountant, before relying on them.",
        },
      ],
    },
    {
      heading: "Contractor invoicing with Truss",
      blocks: [
        {
          type: "p",
          text: "Truss is one way to send contractor invoices and take payments from your phone or a browser. You upload the invoice PDF you already make, then enter the amount due, a due date and an optional memo. Truss has no line-item invoice builder, so the invoice itself stays in the layout you choose.",
        },
        {
          type: "p",
          text: "For deposit and progress invoices, **Request payment** on a job bills 10%, 25% or 50% of the job total, the remaining balance, or an amount you type. The job keeps the job total, billed to date, paid net of refunds and remaining to bill, and signed change orders are added to the job total.",
        },
        {
          type: "p",
          text: "Truss emails the invoice with the PDF attached and a \"Pay with bank or card\" button, or you can text the pay link from your own phone. The client pays by card or US bank account on the pay page, or pays you another way, such as Zelle or a check, and you mark the invoice as paid. An invoice shows Overdue after its due date. Truss does not send automatic payment reminders, so you follow up with Resend or a text.",
        },
        {
          type: "p",
          text: "Invoices are unlimited on every plan, including Free. Truss charges 1% of each card or bank payment, paid by you, on top of Stripe's fees, and nothing on payments you mark as paid. See [invoicing in Truss](/invoicing) and [online payments](/payments).",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Can I send a contractor invoice by text message?",
      a: "Yes. Text the client a link to the invoice, or to a page where they can view and pay it, along with the amount and due date. Keep the PDF on file as well, so there is a written copy of what you billed.",
    },
    {
      q: "Should I bill a signed change order on its own invoice?",
      a: "Either works, as long as your contract says how change orders are billed. Small changes usually go on the next progress invoice. A large change, or one that needs materials before the next milestone, is often worth billing on its own right after it is signed.",
    },
    {
      q: "Should contractor invoices be numbered?",
      a: "Yes. Give every invoice a unique number in sequence and never reuse one. It makes payments easy to match, helps at tax time, and gives you and the client a simple way to refer to a bill.",
    },
    {
      q: "How soon should I send an invoice after finishing work?",
      a: "The same day. The client is most ready to pay while the finished work is in front of them, and every day you wait pushes your payment back by at least a day.",
    },
    {
      q: "Can I invoice before the job is finished?",
      a: "Yes, if your contract allows it. Deposit and progress invoices bill part of the price at signing and at milestones, and the final invoice bills the rest at completion. Write the schedule into the contract so the client expects each invoice.",
    },
    {
      q: "What happens in Truss when an invoice passes its due date?",
      a: "The invoice shows Overdue, and it counts in the overdue total on Home. Truss does not email the client on its own, so you follow up by resending the invoice email or texting the pay link from your phone.",
    },
    {
      q: "What should I attach to a progress invoice?",
      a: "Enough for the client to check the bill against the contract: the milestone reached, the contract total with signed change orders, what has been billed and paid so far, and the balance due now. A few photos of the finished milestone help when the client is not on site.",
    },
  ],
  related: [
    "/invoicing",
    "/payments",
    "/guides/contractor-payment-terms-explained",
    "/guides/deposits-and-progress-billing",
    "/guides/how-to-get-paid-faster-as-a-contractor",
    "/iphone-app",
  ],
  updated: "2026-12-19",
  ogLine: "How to invoice as a contractor",
};

export default page;

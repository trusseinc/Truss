import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/guides/how-to-get-paid-faster-as-a-contractor",
  kind: "guide",
  title: "How to Get Paid Faster as a Contractor | Truss",
  description:
    "Practical ways to get paid faster as a contractor: clear terms, deposits, progress billing, same-day invoices with a payment link, and steady follow-up.",
  navLabel: "Get paid faster",
  blurb: "The habits that shorten the time between finishing work and money in your account.",
  eyebrow: "Guide",
  h1: "How to get paid faster as a contractor",
  intro:
    "Most slow payments come from a handful of fixable causes: vague terms, late invoices, awkward ways to pay and no follow-up. This guide covers each one, plus what actually decides how fast card and bank payments reach your account.",
  summary:
    "Agree on payment terms in the contract, take a deposit, and bill in stages so less is owed at any one time. Send each invoice the day the work is done, with a link the client can pay by card or bank, and follow up on a set schedule when it is late. Once a client pays online, the payment processor's payout schedule decides when the money lands, so learn how it works.",
  hero: {
    screen: "web-invoice",
    caption:
      "An overdue $5,000 invoice in the Truss web app, issued Dec 1 and due Dec 15, with its activity and a Mark as paid button.",
  },
  sections: [
    {
      heading: "Start with clear payment terms in the contract",
      blocks: [
        {
          type: "p",
          text: "An invoice the client expected gets paid sooner than one that surprises them. Write the payment terms into the contract: how much is due at signing, what triggers each progress payment, when the final payment is due, and how the client can pay. A client who signed those terms rarely argues with an invoice that follows them.",
        },
        {
          type: "p",
          text: "Be specific about timing. \"Due on completion\" leaves room for debate about what completion means. \"Due within 7 days of the final walkthrough\" does not. Our guide to [contractor payment terms](/guides/contractor-payment-terms-explained) covers the common wording.",
        },
      ],
    },
    {
      heading: "Take a deposit and bill in progress payments",
      blocks: [
        {
          type: "p",
          text: "A deposit gets money in before you spend your own on materials. Progress payments then keep the amount owed small at every stage. If a client stalls on one payment, you find out early, not after the job is finished and your leverage is gone.",
        },
        {
          type: "p",
          text: "Tie each payment to a stage the client can see, such as rough-in passed or cabinets installed. The invoice then arrives right after a moment when the client is pleased with visible progress. See [deposits and progress billing](/guides/deposits-and-progress-billing) for example schedules.",
        },
        {
          type: "note",
          title: "Check your state's rules",
          text: "Some states limit how large a home-improvement deposit can be. This is general information, not legal advice; check your state's rules before setting yours.",
        },
      ],
    },
    {
      heading: "Invoice the day the work is done, with a payment link",
      blocks: [
        {
          type: "p",
          text: "Every day between finishing a stage and sending the invoice is a day added to when you get paid. Send the invoice the same day, ideally from the site. Waiting for the weekend to do paperwork pushes every payment back by days.",
        },
        {
          type: "p",
          text: "A good invoice answers every question before the client asks it:",
        },
        {
          type: "list",
          items: [
            "an invoice number and the job name or address;",
            "what the payment is for, tied to the contract or the stage of work;",
            "the amount due and a specific due date;",
            "how to pay, with a link that opens a payment page directly.",
          ],
        },
        {
          type: "p",
          text: "An invoice with a payment link removes the steps that cause delay: finding a checkbook, looking up your address, or logging into a bank to set up a new payee. Our guide on [how to invoice as a contractor](/guides/how-to-invoice-as-a-contractor) walks through the rest.",
        },
      ],
    },
    {
      heading: "Make it easy to pay: card, bank (ACH) and other options",
      blocks: [
        {
          type: "p",
          text: "Clients pay faster when they can pay the way they already like to. Offer at least two options, and put them on every invoice.",
        },
        {
          type: "table",
          caption: "Common ways clients pay contractors",
          head: ["Method", "What the client does", "What to know"],
          rows: [
            ["Card", "Pays from a link with a credit or debit card", "Convenient for clients; card fees are the highest of these options"],
            ["Bank payment (ACH)", "Pays from a link with their bank account", "Much lower fees on large invoices; takes several business days to clear"],
            ["Zelle, Venmo, Cash App", "Sends money to your handle", "Record the payment yourself; check each service's terms for business use"],
            ["Check", "Mails or hands you a check", "Familiar to some clients; you wait for the mail and the deposit to clear"],
          ],
        },
        {
          type: "h3",
          text: "What card and bank payments cost",
        },
        {
          type: "p",
          text: "Under Stripe's standard US pricing as of December 2026, a domestic card payment costs 2.9% + 30¢ and an ACH bank payment costs 0.8%, capped at $5. On large invoices that difference adds up, so it is worth inviting clients to accept ACH payments for big progress bills.",
        },
        {
          type: "p",
          text: "Take a hypothetical $5,000 invoice. Paid by card, Stripe's fee is $145.30. Paid by bank, it is $5. Any fee your invoicing app adds comes on top of that.",
        },
      ],
    },
    {
      heading: "How fast do I get paid after a client pays online?",
      blocks: [
        {
          type: "p",
          text: "A client clicking \"pay\" is not the same as money in your bank account. With Stripe, which many invoicing apps use, timing works like this:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Bank (ACH) payments** take several business days to clear, and show as processing until they do. Plan for that gap on large bank-paid invoices.",
            "Once a payment is available, US payouts usually arrive in your bank account **2 business days** later.",
            "Your **first payout** typically takes **7 to 14 days** after your first live payment, depending on your industry and risk level.",
          ],
        },
        {
          type: "p",
          text: "So set up your payment account well before a big job's deposit is due, and tell clients that bank payments take a few days to show as paid. If an app promises instant payouts, ask who sets that timing and what it costs.",
        },
      ],
    },
    {
      heading: "Follow up on late invoices, and keep records",
      blocks: [
        {
          type: "p",
          text: "Most late payments are forgotten, not refused. A polite, specific reminder usually fixes them. Pick a schedule and stick to it so following up feels routine, not personal.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**On the due date:** a friendly note with the invoice number, amount and the payment link.",
            "**A few days late:** a short message asking whether anything is holding the payment up.",
            "**A week or two late:** a phone call. Ask when you can expect payment and write down the answer.",
            "**Still unpaid:** a formal written notice that refers to the payment terms in the signed contract.",
          ],
        },
        {
          type: "p",
          text: "Get every [change order](/change-orders) signed before you do the extra work. Unsigned extras are the invoices clients dispute most often. Keep the signed contract, change orders, invoices and payment records together on each job, so you can answer any question about a bill in a minute.",
        },
      ],
    },
    {
      heading: "Using Truss to invoice with a payment link",
      blocks: [
        {
          type: "p",
          text: "Truss is one option for the invoicing side. You upload the invoice PDF, enter the amount and pick a due date (it starts at 14 days out). Truss emails it with a button to pay by card or bank, and you can also text the link from your own phone. The pay page can list your Zelle, Venmo or Cash App handles, and clients can report a payment made another way for you to confirm.",
        },
        {
          type: "screenshot",
          screen: "web-home",
          caption: "The Truss web app's Home: earnings, outstanding and overdue totals, documents waiting for signature and recent activity.",
        },
        {
          type: "p",
          text: "Invoices show as overdue on their own after the due date. Truss does not send automatic reminders: you follow up yourself, with Resend or by texting the link again. Truss does not make payouts faster either; your payout schedule is set by Stripe on your own Stripe account.",
        },
        {
          type: "p",
          text: "On card and bank payments, you pay a 1% Truss fee plus Stripe's fees, and your client pays the invoice amount. On the hypothetical $5,000 invoice, that is $50 to Truss on top of Stripe's fee. Payments by Zelle, check or cash that you mark as paid carry no Truss fee. See [payments](/payments) for the details.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "How fast do I get paid when a client pays by card?",
      a: "With Stripe in the US, payouts usually arrive 2 business days after a payment is available, and your first payout typically takes 7 to 14 days. Your payment provider sets this timing, not your invoicing app.",
    },
    {
      q: "Why does a bank payment show as processing?",
      a: "ACH bank payments take several business days to clear. Until they do, the payment shows as processing. Bank payments cost much less in fees than cards, so the wait is often worth it on large invoices.",
    },
    {
      q: "Should I pass card fees on to my clients?",
      a: "That is a business choice, and surcharging cards comes with rules you should check first. A simpler option is to offer bank payment, which costs far less on large invoices, and build your costs into your prices.",
    },
    {
      q: "What payment terms help contractors get paid sooner?",
      a: "Short, specific ones tied to visible milestones: a deposit at signing, progress payments due within a few days of each stage, and a final payment due soon after the walkthrough. Put them in the contract so the client agrees before work starts.",
    },
    {
      q: "Is it unprofessional to send an invoice right after finishing?",
      a: "No. Clients expect it, and the work is fresh in their minds. Sending it the same day signals you run an organized business.",
    },
    {
      q: "Does Truss send payment reminders?",
      a: "No. Truss marks an invoice overdue after its due date and lists it on Home, but you send any follow-up yourself, by resending the invoice email or texting the pay link from your phone.",
    },
    {
      q: "Does Truss email me when a client pays?",
      a: "Not for card or bank payments; the app updates on its own and shows the payment on Home. You do get an email when a client reports paying another way, such as Zelle, so you can confirm it.",
    },
  ],
  related: [
    "/payments",
    "/invoicing",
    "/guides/how-to-invoice-as-a-contractor",
    "/guides/contractor-payment-terms-explained",
    "/guides/deposits-and-progress-billing",
    "/pricing",
  ],
  updated: "2026-12-19",
  ogLine: "How to get paid faster",
};

export default page;

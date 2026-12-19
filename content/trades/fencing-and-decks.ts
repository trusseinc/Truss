import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/for/fencing-and-decks",
  kind: "trade",
  title: "Fence Contract and Deck Builder Invoice App | Truss",
  description:
    "A fence contract app and deck builder invoice app: layout drawings the client initials, deposits before you order lumber, and signed change orders.",
  navLabel: "Fencing and decks",
  blurb: "Layout sign-off in the contract, a deposit invoice before the lumber order, and change orders for gates, stairs and price changes.",
  eyebrow: "For fence and deck builders",
  h1: "A fence contract and deck builder invoice app",
  intro:
    "Have the client initial the fence line or deck layout in the contract, bill a deposit before you order lumber, and put added gates, stairs and material price changes on signed change orders.",
  hero: {
    screen: "web-recipients",
    caption: "A contract waiting for signature in the Truss web app: the client is signer 1, with options to text the signing link to a phone number or copy it.",
  },
  steps: [
    {
      title: "Add the layout to your contract",
      text: "Scan your site sketch or marked-up survey and include it as a page of the contract PDF.",
    },
    {
      title: "Get the layout initialed",
      text: "Place initials and a checkbox on the layout page, a signature at the end, sign first, and send.",
    },
    {
      title: "Bill the deposit before ordering",
      text: "Use Request payment for 50% or a typed amount, and order lumber once it is paid.",
    },
    {
      title: "Change orders, then the balance",
      text: "Added gates or stairs go on signed change orders. Bill the Remaining balance at completion.",
    },
  ],
  sections: [
    {
      heading: "Fencing estimate app: linear feet, gates and the drawing",
      blocks: [
        {
          type: "p",
          text: "A fence estimate is mostly numbers: linear feet, height, material, post spacing, the number of gates and what happens to the old fence. A deck estimate adds the footprint, framing, decking material, railing and stairs. Truss does not calculate any of it. You price it the way you do now and upload the estimate as a PDF.",
        },
        {
          type: "p",
          text: "Include the drawing. A hand sketch on graph paper is fine: scan it with the iPhone camera along with the pricing pages, and Truss saves them as one PDF. On a computer you can drag the PDF onto the page in the [web app](/web-app). Enter the price, and it becomes the job total.",
        },
      ],
    },
    {
      heading: "Property line and layout sign-off in the fence contract",
      blocks: [
        {
          type: "p",
          text: "Where a fence goes is the question most likely to come back later, from the client or a neighbor. Whatever your contract says about who confirms the property line, a layout page the client has initialed shows exactly what they approved and when.",
        },
        {
          type: "list",
          items: [
            "**Initials** on the layout page, beside the drawing of the fence line or deck footprint.",
            "A **checkbox** next to a sentence in your contract, such as \"Owner has confirmed the fence location shown on the drawing.\"",
            "A **text** field for anything the client needs to fill in, such as which side of the fence faces their yard.",
            "**Signature** and **date signed** on the last page, for you and for each owner.",
          ],
        },
        {
          type: "p",
          text: "You sign first, then each owner signs in the order you set; if a house has two owners, add both. Every event is recorded with its time, IP address and browser, and the finished PDF has a certificate of completion attached. The signed file is sealed with a SHA-256 fingerprint so anyone can check later that the layout page was not changed.",
        },
        {
          type: "note",
          title: "General information, not legal advice",
          text: "A signed layout page records what the client approved. It does not establish where a property line is. If the line is uncertain, settle it before you dig.",
        },
      ],
    },
    {
      heading: "Deposits before you order lumber",
      blocks: [
        {
          type: "p",
          text: "Fence and deck builders usually commit money to material before the first post goes in, so the deposit invoice comes first. On the job, tap **Request payment**, choose 50% or type the amount your contract calls for, attach your invoice PDF and send it. When the client pays, the job shows it, and you can place the order.",
        },
        {
          type: "p",
          text: "On a larger deposit, how the client pays makes a real difference to what you keep. Say you build a 12-by-16-foot composite deck for $18,500 and bill 50%, or $9,250.",
        },
        {
          type: "table",
          caption: "Hypothetical $9,250 deposit (Stripe's standard US pricing as of December 2026)",
          head: ["Paid by", "Stripe fee", "Truss fee (1%)", "You receive"],
          rows: [
            ["Card", "$268.55 (2.9% + 30¢)", "$92.50", "$8,888.95"],
            ["Bank (ACH)", "$5.00 (0.8%, capped at $5)", "$92.50", "$9,152.50"],
            ["Check, recorded with Mark as paid", "None", "None", "$9,250.00"],
          ],
        },
        {
          type: "p",
          text: "The client always pays the invoice amount; the fees come out of your side. A bank payment takes several business days to clear and shows \"Processing\" until it does, which is worth knowing if you are waiting on it to order. Payouts then follow Stripe's schedule. More in [payments](/payments) and the guide to [deposits and progress billing](/guides/deposits-and-progress-billing).",
        },
      ],
    },
    {
      heading: "Material price changes, added gates and stairs",
      blocks: [
        {
          type: "p",
          text: "Two kinds of change show up on fence and deck jobs. The first is scope: the client adds a second gate, wants the deck stairs to wrap a corner, or upgrades to a metal railing. The second is cost: lumber is quoted at one price and costs more by the time you order. If your contract allows a price adjustment, put it on a change order and get it signed before you buy.",
        },
        {
          type: "p",
          text: "On Pro and Business, **Propose change order** on a job with a signed contract opens a form for what changes, the price, an optional schedule change and notes. On the deck, adding a set of stairs at +$1,350 takes the job total from $18,500 to $19,850 once the client signs. On an $8,800 cedar privacy fence, a second 4-foot walk gate at +$475 brings it to $9,275. Our guide on [how to write a change order](/guides/how-to-write-a-change-order) has more examples.",
        },
        {
          type: "screenshot",
          screen: "addFields",
          caption: "The Truss iPhone app placing a client's Sign and Date signed fields on an uploaded PDF, with buttons for signature, initials, date, text box, name and checkbox.",
        },
      ],
    },
    {
      heading: "If a client cancels after the lumber is ordered",
      blocks: [
        {
          type: "p",
          text: "Sometimes a client backs out after paying a deposit. You can refund all or part of the invoice they paid, for example keeping the cost of material you can't return, and the signed contract stays on the job. What you may keep depends on your contract and your state, so write it into the contract before it happens.",
        },
        {
          type: "p",
          text: "Refunds of card and bank payments go back through Stripe to the client, and the client gets a refund email. Stripe's fee and Truss's 1% are not returned on a refund. For a deposit paid by check, record the refund you made and how you returned it.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Can my client sign off on the fence layout drawing?",
      a: "Yes. Make the drawing a page of your contract PDF and place an initials field and a checkbox on it for the client. The signed PDF and its certificate show when they initialed and signed.",
    },
    {
      q: "Can I put a survey or site sketch in the contract?",
      a: "Yes. Scan it with the iPhone camera or include it in the PDF you upload. Truss accepts PDFs up to 25 MB, and photos you pick on iPhone become one PDF.",
    },
    {
      q: "How do I bill a deposit before ordering lumber?",
      a: "On the job, use Request payment for 10%, 25%, 50% of the job total or a typed amount, attach your invoice PDF and send it. There is no separate deposit setting; the deposit is an ordinary invoice.",
    },
    {
      q: "What if lumber prices go up after the contract is signed?",
      a: "If your contract allows an adjustment, send a change order for the difference and wait for the client's signature before ordering. Truss adds it to the job total only once everyone has signed.",
    },
    {
      q: "Should a client pay a large deck deposit by card or bank?",
      a: "Either works in Truss, but the fees differ. Under Stripe's standard US pricing as of December 2026, a card payment costs 2.9% + 30¢ and a bank payment 0.8% capped at $5, plus Truss's 1% on both.",
    },
    {
      q: "Can my crew lead get the layout initialed on site?",
      a: "Yes, on Pro or Business. Team members can upload, send and sign documents. The client signs on their own phone from the link Truss emails them, after confirming a code.",
    },
  ],
  related: ["/estimates-and-contracts", "/change-orders", "/payments", "/guides/deposits-and-progress-billing", "/e-signature", "/web-app"],
  updated: "2026-12-19",
  ogLine: "Fence and deck contracts",
};

export default page;

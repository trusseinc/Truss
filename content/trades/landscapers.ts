import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/for/landscapers",
  kind: "trade",
  title: "Landscaping Invoice and Estimate App | Truss",
  description:
    "A landscaping invoice app and estimate app for design-build installs and maintenance: signed plans, staged billing and card or bank payment links.",
  navLabel: "Landscapers",
  blurb: "Get design-build installs signed and billed in stages, and send each month's maintenance invoice with a payment link.",
  eyebrow: "For landscapers",
  h1: "A landscaping invoice and estimate app for installs and upkeep",
  intro:
    "Get a design-build plan signed, bill the install in stages, and send each month's maintenance invoice with a card or bank payment link. You upload your own PDFs from your iPhone or a computer.",
  hero: {
    screen: "web-invoice",
    caption: "An invoice in the Truss web app: INV-0001 for $5,000, marked overdue after its Dec 15 due date, with its activity and a Mark as paid button.",
  },
  steps: [
    {
      title: "Open a job per install or season",
      text: "Create a job for the backyard install, or one for a client's maintenance season, and upload your estimate PDF. Truss sets the job total from it.",
    },
    {
      title: "Get the plan signed",
      text: "Upload the contract with its planting plan pages, place initials and signature fields, sign first, and send your client a private link.",
    },
    {
      title: "Bill in stages or by the month",
      text: "Use Request payment for each install stage. For maintenance, send that month's invoice with a typed amount and your invoice PDF.",
    },
    {
      title: "Record how each client pays",
      text: "Clients pay by card or bank from the link, or you mark the invoice paid by check, Zelle, Venmo or cash.",
    },
  ],
  sections: [
    {
      heading: "Two kinds of landscaping work, two ways to bill",
      blocks: [
        {
          type: "p",
          text: "Most landscaping companies run two businesses under one name. Design-build installs are large, one-time projects with a plan, a contract and payments spread across the build. Maintenance is small, steady work billed every month for as long as the client keeps you.",
        },
        {
          type: "p",
          text: "Truss handles both on the same job page, but they use different parts of the app. The table shows which.",
        },
        {
          type: "table",
          caption: "How installs and maintenance map to Truss",
          head: ["", "Design-build install", "Monthly maintenance"],
          rows: [
            ["Paperwork to sign", "Estimate, contract, plan pages, change orders", "A service agreement, signed once a season"],
            ["How you bill", "Request payment: 10%, 25%, 50%, Remaining or a typed amount", "One invoice each month that you send yourself"],
            ["Typical changes", "Added lighting, plant substitutions, a larger patio", "A skipped visit, an extra cleanup"],
            ["Tool for the change", "A signed [change order](/change-orders) (Pro and Business)", "A credit on the job, or a separate invoice"],
          ],
        },
      ],
    },
    {
      heading: "Landscaping estimate app: get the design-build plan approved",
      blocks: [
        {
          type: "p",
          text: "Truss does not draw plans or build estimates. You keep using the design software, spreadsheet or paper form you already have, save it as a PDF, and upload it to the job as an estimate. Truss reads the job total you enter and puts it at the top of the job.",
        },
        {
          type: "p",
          text: "Say you quote a $24,000 backyard: a 400-square-foot paver patio, two planting beds and drip irrigation. Your PDF has three pages of pricing and one page with the planting plan. Place an **initials** field on the plan page so the client confirms the layout, a **checkbox** if you want them to accept plant substitutions of equal size, and the signature and date signed fields on the last page.",
        },
        {
          type: "p",
          text: "Once the client signs, Truss offers to use the signed estimate's amount as the job total. The contract is a separate upload, so you can send it right after, or combine estimate and contract into one PDF if that is how you work. Our guide on [estimates, quotes and contracts](/guides/estimate-vs-quote-vs-contract) explains the difference.",
        },
      ],
    },
    {
      heading: "Billing a landscape install in stages",
      blocks: [
        {
          type: "p",
          text: "On the job page, **Request payment** offers 10%, 25% and 50% of the job total, the remaining balance, or an amount you type. Each request becomes an invoice with your PDF attached, and the job keeps a running count of what is billed, paid and left to bill.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "At signing: 25% of $24,000, or $6,000, to order stone, plants and irrigation parts.",
            "When the patio and beds are built: 50%, or $12,000.",
            "At the final walkthrough: Remaining, which is $6,000 if nothing changed.",
          ],
        },
        {
          type: "p",
          text: "Installs often change partway through. If the client adds low-voltage lighting for $2,800, write it as a change order and send it for signature. Once they sign, the job total becomes $26,800 and the final Remaining invoice is $8,800. If a specified tree is unavailable and you plant a smaller one, a credit change order lowers the total instead. See [deposits and progress billing](/guides/deposits-and-progress-billing) for more ways to split a job.",
        },
      ],
    },
    {
      heading: "Monthly landscape maintenance invoices: what Truss does and does not do",
      blocks: [
        {
          type: "p",
          text: "Truss does not send recurring invoices, and it cannot save a client's card to charge each month. For maintenance clients, you send each month's invoice yourself. It takes a minute per client, but it is a manual step, and you should plan for it.",
        },
        {
          type: "p",
          text: "One way to set it up: create a job called \"2027 maintenance\" for each client, with the season's total as the job total. If the agreement is $400 a month from April through November, the job total is $3,200. Each month, use Request payment with a typed $400, attach that month's invoice PDF, and send it.",
        },
        {
          type: "list",
          items: [
            "**Due date:** a date picker that starts 14 days out. Set it to whatever your agreement says.",
            "**Skipped visit:** use **Issue credit** on the job, for example $100 for a missed mow. Truss takes it off the next invoice for that job automatically.",
            "**Extra work:** a fall cleanup or mulch refresh can go on its own invoice on the same job.",
            "**Late payers:** Truss marks an invoice Overdue after its due date. There are no automatic reminders, so resend it or text the link from your phone.",
          ],
        },
        {
          type: "note",
          title: "Invoices are free to send on every plan",
          text: "Invoices never count toward the Free plan's 3 documents a month, so a maintenance-only route can run on Free. Estimates, contracts and other signed documents do count.",
        },
      ],
    },
    {
      heading: "Crew leads, the owner, and who handles the money",
      blocks: [
        {
          type: "p",
          text: "On Pro and Business, your crew leads can have their own logins. Members can create jobs and clients, upload and send documents for signature, sign, and propose change orders from the field. Money actions stay with the owner: requesting payment, marking invoices paid, refunds and credits.",
        },
        {
          type: "p",
          text: "That split works well for landscapers. A foreman can get a lighting change order signed on site, while invoices and payments stay in one person's hands. Pro covers up to 5 users and Business up to 100, at $9.99 a month for each user after the first. See [teammates](/team) for how joining works.",
        },
        {
          type: "screenshot",
          screen: "web-home",
          caption: "The Truss web app's Home screen: earnings, outstanding and overdue totals, documents waiting for signature and recent activity.",
        },
      ],
    },
    {
      heading: "What a landscaping invoice app costs with Truss",
      blocks: [
        {
          type: "p",
          text: "Free covers 1 user and 3 signed documents a month, with unlimited invoices. Pro is $19.99 a month and Business is $49.99 a month, both with unlimited documents, change orders and teammates, and a 14-day free trial. When a client pays online, Truss keeps 1% and Stripe charges its own processing fee. Checks and other payments you mark as paid carry no Truss fee. Full details are on [pricing](/pricing).",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Can Truss bill my maintenance clients automatically every month?",
      a: "No. Truss does not create recurring invoices. You send each month's invoice yourself, which takes a typed amount, your invoice PDF and a due date.",
    },
    {
      q: "Can a maintenance client keep a card on file for autopay?",
      a: "No. Truss does not save client cards or charge them automatically. Each invoice has its own link, and the client pays it by card or bank, or pays you another way that you record.",
    },
    {
      q: "How do I handle a skipped visit on a maintenance account?",
      a: "Issue a credit on the client's job for the visit's value. Truss applies it as a negative line on the next invoice for that job, so you don't have to edit the invoice by hand.",
    },
    {
      q: "Can a client approve a planting plan in Truss?",
      a: "Yes. Include the plan as a page of your estimate or contract PDF and place an initials field on it for the client. The signed PDF and its certificate of completion show when they initialed and signed.",
    },
    {
      q: "Do maintenance invoices count toward the Free plan's limit?",
      a: "No. Invoices never count. Only estimates, contracts and other documents you send for signature count toward the 3 a month on Free, and resends are free.",
    },
    {
      q: "What is the best landscaping invoice app?",
      a: "Look for one that handles both staged install billing and monthly invoices, takes card and bank payments, and records checks. Truss does those things but does not automate recurring billing, so compare that against how many maintenance clients you invoice each month.",
    },
  ],
  related: ["/invoicing", "/change-orders", "/guides/deposits-and-progress-billing", "/payments", "/team", "/estimates-and-contracts"],
  updated: "2026-12-19",
  ogLine: "Landscaping estimates and invoices",
};

export default page;

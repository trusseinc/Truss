import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/for/painters",
  kind: "trade",
  title: "Painting Estimate and Invoice App | Truss",
  description:
    "A painting estimate app and invoice app for interior and exterior jobs: signed color schedules, change orders for added rooms, and material deposits.",
  navLabel: "Painters",
  blurb: "Get color schedules initialed, turn added rooms into signed change orders, and bill a materials deposit before you buy paint.",
  eyebrow: "For painters",
  h1: "A painting estimate app that puts color changes and added rooms in writing",
  intro:
    "Send your own painting estimate for signature, get the color schedule initialed, and turn every new color or extra room into a change order the client signs. Then bill the materials deposit and the final balance from the same job.",
  hero: {
    screen: "addFields",
    caption: "Placing Sign and Date signed fields for a client on an uploaded PDF in the Truss iPhone app.",
  },
  steps: [
    {
      title: "Upload your painting estimate",
      text: "Scan a paper estimate on site, or upload the PDF from your computer. Enter the job total and Truss puts it on the job.",
    },
    {
      title: "Get colors and scope initialed",
      text: "Place initials on the color schedule page, a signature and date for the client, sign it yourself, and send the link.",
    },
    {
      title: "Bill the materials deposit",
      text: "Use Request payment for 25% or a typed amount, attach your invoice PDF, and send it before you buy paint.",
    },
    {
      title: "Change orders, then the final",
      text: "Added rooms and color changes become signed change orders. At the walkthrough, bill the Remaining balance.",
    },
  ],
  sections: [
    {
      heading: "Interior and exterior painting estimates, signed before you tape",
      blocks: [
        {
          type: "p",
          text: "A painting estimate is only as clear as its scope. Interior jobs are usually priced room by room, with walls, ceilings, trim and doors listed separately. Exterior jobs are priced by side or elevation, with prep such as scraping, caulking and priming called out. Write it the way you always have, then save it as a PDF.",
        },
        {
          type: "p",
          text: "Truss has no estimate builder or templates. You upload your own document: scan a handwritten estimate with the iPhone camera, pick photos of it (they become one PDF), or upload a file. Then place fields for the client. These work well on a painting estimate:",
        },
        {
          type: "list",
          items: [
            "**Initials** on the color schedule page, so the client confirms each room's color and sheen.",
            "**Text** fields where the client writes a color name or number they have not picked yet.",
            "**Checkboxes** for things the client agrees to, such as clearing furniture from the rooms before day one.",
            "**Signature** and **date signed** at the end. Copy the initials field to every page if you want each page acknowledged.",
          ],
        },
        {
          type: "p",
          text: "You sign first, then the client signs from a private link on their own phone or computer, with no account. Read [how e-signatures work in Truss](/e-signature) for the full signing flow.",
        },
      ],
    },
    {
      heading: "Color changes and added rooms as painting change orders",
      blocks: [
        {
          type: "p",
          text: "Most disagreements on painting jobs start with a small request made in person. The client sees the sample dry on the wall and wants a darker shade that needs an extra coat. Or they ask you to do the hallway \"while you're here\". A signed change order settles the price before you open another can.",
        },
        {
          type: "p",
          text: "On Pro and Business, **Propose change order** on a job with a signed contract opens a short form: what changes, the price increase or decrease, an optional schedule change, and notes. The client signs it like any other document, and it is added to the job total only once everyone has signed.",
        },
        {
          type: "table",
          caption: "Hypothetical change orders on a $6,800 interior repaint",
          head: ["Change", "Price", "Schedule"],
          rows: [
            ["Living room switched to a deep navy that needs a third coat", "+$280", "No change"],
            ["Upstairs hallway and stairwell added", "+$650", "+1 day"],
            ["Client decides the garage ceiling can wait", "-$220", "No change"],
          ],
        },
        {
          type: "p",
          text: "With all three signed, the job total goes from $6,800 to $7,510. If you prefer your own change order form, upload it as a PDF with the amount instead. Our guide on [how to write a change order](/guides/how-to-write-a-change-order) covers what to put in one.",
        },
      ],
    },
    {
      heading: "Material deposits with a painting invoice",
      blocks: [
        {
          type: "p",
          text: "Truss has no separate deposit setting. A materials deposit is an ordinary invoice: on the job, tap **Request payment**, choose 25% (or type an amount), attach your invoice PDF, and send it. On the $6,800 job, 25% is $1,700, sent the day the estimate is signed so the paint is paid for before you buy it.",
        },
        {
          type: "p",
          text: "Some clients buy their own paint. If that happens after the estimate is signed, use **Issue credit** on the job for the materials you no longer supply, say $180. Truss subtracts it from the next invoice on that job automatically.",
        },
      ],
    },
    {
      heading: "Painting invoice app: the final payment at the walkthrough",
      blocks: [
        {
          type: "p",
          text: "At the final walkthrough, choose **Remaining** on Request payment. Truss bills whatever is left of the job total after the deposit and any signed change orders. In the example, that is $7,510 minus $1,700, or $5,810.",
        },
        {
          type: "p",
          text: "Send it by email from Truss, or text the payment link from your own phone while you are still in the house. The client pays the invoice's remaining balance by card or bank on any device. If they would rather hand you a check, tap **Mark as paid** and choose Check. Truss charges no fee on payments you record that way.",
        },
        {
          type: "screenshot",
          screen: "web-job",
          caption: "A job in the Truss web app: the job total, billed to date, paid net of refunds and remaining to bill, with a Request payment button.",
        },
        {
          type: "p",
          text: "The job page keeps the numbers straight for everyone on your side: job total, billed to date, paid net of refunds and remaining to bill, plus an activity log of every change order. See [invoicing](/invoicing) for how invoices are sent and tracked.",
        },
      ],
    },
    {
      heading: "Exterior painting jobs that run across weeks",
      blocks: [
        {
          type: "p",
          text: "A full exterior can stretch over several weeks, so painters often bill it in more than two parts. One hypothetical split for a $14,000 exterior: 25% at signing for materials, 50% when prep and priming are done on every side, and the remaining 25% after the final coat and cleanup.",
        },
        {
          type: "p",
          text: "Rotten trim or siding found during scraping is a common change on exterior work. Price the repair, send it as a change order, and wait for the signature before you replace the boards. If the client declines it, they can give a reason, and you get an email.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Should a paint color change be a change order?",
      a: "If it changes the price or the schedule, yes. A darker color that needs another coat or a different product costs more, and a signed change order records the new price before you do the work.",
    },
    {
      q: "Is there a painting estimate template in Truss?",
      a: "No. Truss does not offer templates or an estimate builder. You write the estimate in whatever you use now, save it as a PDF or scan it, and upload it to send for signature.",
    },
    {
      q: "How much deposit should a painter ask for?",
      a: "Truss does not set it; your estimate or contract does. Request payment offers 10%, 25% and 50% of the job total, or any amount you type, so you can bill whatever your agreement says.",
    },
    {
      q: "Can the homeowner write in a color they haven't chosen yet?",
      a: "Yes. Place a text field on the color schedule for the client. Whatever they type is flattened into the signed PDF along with their initials and signature.",
    },
    {
      q: "Can I send a painting estimate from my phone at the walkthrough?",
      a: "Yes. In the Truss iPhone app, scan your paper estimate with the camera, place the fields, sign, and send the link by email or text it from your own phone.",
    },
    {
      q: "What happens if the client pays part of the final with a check?",
      a: "Mark the invoice as partly paid by check for that amount. If they pay the rest online, the payment link charges the remaining balance.",
    },
  ],
  related: ["/change-orders", "/estimates-and-contracts", "/guides/how-to-write-a-change-order", "/invoicing", "/e-signature", "/guides/deposits-and-progress-billing"],
  updated: "2026-12-19",
  ogLine: "Painting estimates and invoices",
};

export default page;

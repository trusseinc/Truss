import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/guides/how-to-write-a-change-order",
  kind: "guide",
  title: "How to Write a Change Order (With Example) | Truss",
  description:
    "How to write a change order for a construction job: what to include, when to write it, a worked example, and the mistakes that cost contractors money.",
  navLabel: "Writing a change order",
  blurb: "What a construction change order is, what goes in one, and a worked example with the numbers.",
  eyebrow: "Guide",
  h1: "How to write a change order",
  intro:
    "A change order is a short written agreement that changes the scope, price or schedule of a contract you have already signed. Write it, and get it signed, before you do the changed work.",
  summary:
    "A change order amends a signed contract. It names the original contract and job, describes exactly what is changing, states the price increase or credit and any change to the schedule, and is signed and dated by you and your client. Write it and get it signed before the changed work starts, so the new price is agreed now instead of argued about at the final invoice.",
  hero: {
    screen: "changeOrder",
    caption: "A change order in the Truss iPhone app that amends JOB-0009, adding $425.00 for extra sealant for a new total of $2,160.00.",
  },
  sections: [
    {
      heading: "What is a change order?",
      blocks: [
        {
          type: "p",
          text: "A change order is a written amendment to a construction contract. It changes one or more of three things: the work, the price or the schedule. Once you and your client sign it, it becomes part of the contract.",
        },
        {
          type: "p",
          text: "A change order is not a new contract. It points back to the original agreement and changes only what it says it changes. Payment terms, warranty, insurance and everything else in the original contract still apply unless the change order says otherwise.",
        },
        {
          type: "p",
          text: "Almost every job of any size needs at least one. These are the usual reasons:",
        },
        {
          type: "list",
          items: [
            "**Client request:** an upgrade, an addition, or something the client no longer wants.",
            "**Hidden conditions:** rot behind a wall, a buried slab, wiring that is not to code.",
            "**Code or inspector requirements:** work the inspector or engineer requires that was not in the plans.",
            "**Material substitutions:** the specified product is unavailable and the replacement costs more or less.",
            "**Credits:** work removed from the scope, which lowers the contract price.",
          ],
        },
      ],
    },
    {
      heading: "What to include in a construction change order",
      blocks: [
        {
          type: "p",
          text: "A good change order lets someone who never saw the job understand what changed and what it costs. Include these parts, in roughly this order:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Header and number:** your business name and contact details, the words \"Change order\", a number (1, 2, 3 in order for each job) and the date it was written.",
            "**Reference to the original contract and job:** the client's name, the job address, your job name or number, and the date of the original contract.",
            "**Description of the change:** what is added, removed or substituted, with quantities, sizes, brands or model numbers where they matter. If there is room for doubt, say what is not included.",
            "**Reason:** optional, but one line such as \"client request\" or \"rot found behind the tub wall\" helps later.",
            "**Price increase or credit:** the amount of this change. If the client may question it, show how you built it: labor, materials, subcontractors, and overhead and profit.",
            "**Running contract total:** the original contract price, the total of earlier signed change orders, this change, and the new contract price.",
            "**Schedule impact:** the working days added or removed and the new completion date, or a clear line that says the schedule does not change.",
            "**Payment:** when the change will be billed, for example with the next progress invoice or in full before the work starts.",
            "**Signatures and dates:** a signature line for you and for every person who signed the original contract, each with a printed name and the date signed.",
          ],
        },
        {
          type: "h3",
          text: "When you can't price the change yet",
        },
        {
          type: "p",
          text: "Sometimes you can't know the cost until you open things up. In that case, don't leave the price blank. Say how it will be priced, for example time and materials at stated hourly rates and material cost plus a stated markup, with a not-to-exceed amount the client approves now.",
        },
      ],
    },
    {
      heading: "When to write a change order: before the work",
      blocks: [
        {
          type: "p",
          text: "Write the change order as soon as the change is agreed in conversation, and get it signed before you start the changed work. A signature before the work is an agreement. A request for a signature after the work is a request for money, and that is a weaker place to negotiate from.",
        },
        {
          type: "p",
          text: "Check your own contract too. Many construction contracts say changes must be in writing and signed by both parties, and some state home improvement laws require written change orders on residential jobs. If yours does, extra work done on a verbal okay can be hard to collect for.",
        },
        {
          type: "p",
          text: "The hard case is the surprise you find mid-job that can't wait, such as an open roof with rain coming. Protect the job first. Then take photos, send the client a text or email that says what you found, what you propose and the price or pricing method, and follow with a signed change order as soon as you can.",
        },
        {
          type: "list",
          items: [
            "Write one when the client asks for anything outside the written scope, even if it sounds small.",
            "Write one when you find a condition the contract did not cover.",
            "Write one when an inspector or engineer requires work that was not in the plans.",
            "Write one for credits too, so the lower price is on paper and signed.",
          ],
        },
      ],
    },
    {
      heading: "A change order example with the numbers",
      blocks: [
        {
          type: "p",
          text: "Say you signed an $18,000 contract to remodel a bathroom, your job 1042, dated March 3. You already have one signed change order for a recessed shower niche at $640. Halfway through, the client asks for a heated floor and a larger porcelain tile instead of the specified ceramic. Here is how that change order might read.",
        },
        {
          type: "table",
          caption: "Example change order for a bathroom remodel (hypothetical)",
          head: ["Part", "What it says"],
          rows: [
            ["Number and date", "Change order 2, written April 8"],
            ["Original contract", "Bathroom remodel at the client's home, job 1042, contract dated March 3"],
            [
              "Description",
              "Install an electric radiant floor heating mat and thermostat under about 45 square feet of bathroom floor, connected by our licensed electrician. Replace the specified 12x12 ceramic floor tile with the 12x24 porcelain tile the client selected.",
            ],
            ["Reason", "Client request"],
            ["Price of this change", "Add $2,150: heating mat and thermostat $780, electrical labor $520, tile upgrade and extra setting labor $550, overhead and profit $300"],
            ["Earlier change orders", "Change order 1: add $640 for a recessed shower niche"],
            ["New contract price", "$18,000 + $640 + $2,150 = $20,790"],
            ["Schedule", "Adds 2 working days. Completion moves from April 23 to April 25."],
            ["Payment", "Billed in full with the next progress invoice"],
            ["Signatures", "Contractor and client, each with printed name and date"],
          ],
        },
        {
          type: "p",
          text: "Look at what the example does. It names the contract it amends, describes the work closely enough that nobody can argue about what was included, shows how the price was built, and carries the running total forward so the client sees the new contract price and not just the extra.",
        },
        {
          type: "p",
          text: "A credit works the same way with the sign reversed. If the client had dropped the niche instead, the change order would say \"Deduct $640\" and show the lower contract price.",
        },
      ],
    },
    {
      heading: "Change order mistakes that cost contractors money",
      blocks: [
        {
          type: "list",
          items: [
            "**Doing the work on a handshake.** The client may remember the conversation differently by the final invoice, or not at all.",
            "**Vague descriptions.** \"Upgrade tile\" invites a dispute about which tile, how many square feet and who pays for the extra labor.",
            "**\"Price to follow.\"** A change order without a price, or a method for setting one, only records that something changed.",
            "**Forgetting the schedule.** If the change adds days and the paper doesn't say so, a late finish can look like your fault.",
            "**Not carrying the total forward.** After three or four changes, neither side knows the real contract price unless each change order shows it.",
            "**Missing signers.** If two owners signed the contract, get both on the change order.",
            "**Saving changes for the end.** One long list of extras at closeout is much harder to agree than several small change orders signed as you go.",
            "**Never billing it.** A signed change order only helps if it reaches an invoice. Add it to the next progress invoice or bill it on its own.",
          ],
        },
        {
          type: "note",
          title: "General information, not legal advice",
          text: "Rules on written contracts and change orders for home improvement work differ by state. If you are unsure what your state requires, ask a construction lawyer or your state's contractor licensing board.",
        },
      ],
    },
    {
      heading: "Change order form: paper, PDF or an app",
      blocks: [
        {
          type: "p",
          text: "A change order form is just a document with the parts listed above. You can build your own in a word processor and save it as a PDF, keep numbered blank forms in the truck, or use software that writes the document for you. Whatever you use, keep each signed change order with the contract it amends.",
        },
        {
          type: "p",
          text: "Paper works, but it gets lost, it is hard to read later, and it is slow to sign when the client is not on site. A PDF sent for e-signature gives you a signed, dated copy and a record of who signed and when. The steps are in [how to get a contract signed online](/guides/how-to-get-a-contract-signed-online), and the same steps apply to a change order.",
        },
        {
          type: "p",
          text: "Once a change order is signed, bill for it. Most contractors add it to the next progress payment, as described in [deposits and progress billing](/guides/deposits-and-progress-billing).",
        },
      ],
    },
    {
      heading: "Writing a change order in Truss",
      blocks: [
        {
          type: "p",
          text: "Truss is an app for contractor documents, e-signatures and invoices, and it has two ways to make a change order, both on the Pro and Business plans. If you already have your own change order document, upload the PDF to the job, enter the amount and mark it as added work or a credit.",
        },
        {
          type: "p",
          text: "If you don't, use **Propose change order** on a job with a signed contract. It is a short built-in form: what changes, whether the price goes up or down and by how much, an optional schedule change, and notes. Truss does not offer a downloadable change order template.",
        },
        {
          type: "p",
          text: "Either way, you sign first, then your client signs from a private link on their phone or computer, with no account. The amount is added to the job total only after everyone has signed, and a declined or voided change order never counts. After signing, Truss offers to put the change on an invoice.",
        },
        {
          type: "screenshot",
          screen: "home",
          caption: "The Truss iPhone Home screen, with a change order to sign listed under assigned tasks.",
        },
        {
          type: "p",
          text: "Pro is $19.99 a month and Business is $49.99 a month, each with a 14-day free trial. The Free plan does not include change orders. Read more about [change orders in Truss](/change-orders) or compare plans on the [pricing page](/pricing).",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Do I need a change order for a small change?",
      a: "Yes, if it changes the price, the schedule or what you agreed to build. Small changes add up, and a one-paragraph signed change order takes minutes. If a change truly costs nothing and adds no time, a short written note signed by the client still protects you.",
    },
    {
      q: "Should I add overhead and profit to a change order?",
      a: "Yes. Changed work uses your time, supervision and insurance just like the original scope, so price it the same way you priced the contract. If your contract states a markup for changes, use that rate and show it as its own line.",
    },
    {
      q: "Who should sign a change order?",
      a: "Everyone who signed the original contract, on both sides. For a homeowner job that is usually you and every owner who signed. For a business client, it is the person with authority to approve changes, which the contract should name.",
    },
    {
      q: "What if the client won't sign the change order?",
      a: "Don't do the changed work until it is resolved. Talk through the price and description, revise the change order if needed, and keep the original scope moving in the meantime. If the change is required by code or safety, explain that in writing and check your contract for how disputes are handled.",
    },
    {
      q: "What should a change order form look like?",
      a: "One page is usually enough: a header with the change order number and date, the contract it amends, the description, the price and new contract total, the schedule change, and signature lines. Truss does not offer a downloadable template, so build yours in a word processor from the parts in this guide, or use the Propose change order form on Pro and Business.",
    },
    {
      q: "How should I number change orders?",
      a: "Number them in order for each job: 1, 2, 3 and so on, with the job name or number next to the change order number. Keep the numbers in sequence even if one is declined, and note that it was declined, so the record has no gaps.",
    },
  ],
  related: [
    "/change-orders",
    "/guides/how-to-get-a-contract-signed-online",
    "/guides/deposits-and-progress-billing",
    "/guides/estimate-vs-quote-vs-contract",
    "/for/remodelers",
    "/for/general-contractors",
  ],
  updated: "2026-12-19",
  ogLine: "How to write a change order",
};

export default page;

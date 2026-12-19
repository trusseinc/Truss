import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/guides/how-to-get-a-contract-signed-online",
  kind: "guide",
  title: "How to Get a Contract Signed Online | Truss",
  description:
    "How to get a contract signed online, step by step: prepare the PDF, choose signers, place fields, send for signature, verify identity and keep the record.",
  navLabel: "Contracts signed online",
  blurb: "Six steps from a finished PDF to a signed contract with an audit trail, on any phone or computer.",
  eyebrow: "Guide",
  h1: "How to get a contract signed online",
  intro:
    "To get a contract signed online, save the final contract as a PDF, place signature fields for each signer, and send it through an e-signature service that checks who is signing and records each step. Your client signs on their phone or computer, with nothing to print.",
  summary:
    "Get a contract signed online in six steps: finish the PDF, decide who signs, place signature and date fields for each signer, send each signer a private link, let the service verify their identity, and keep the signed PDF with its audit trail. Use an e-signature service rather than pasting a signature image into the file, because the record of who signed, when and how is what makes the signature useful if anyone questions it later.",
  hero: {
    screen: "web-recipients",
    caption: "A contract waiting for the client's signature in the Truss web app, with options to text or copy the signing link.",
  },
  sections: [
    {
      heading: "What you need to get documents signed online",
      blocks: [
        {
          type: "p",
          text: "You need three things: the final contract as a PDF, the name and email address of every person who must sign, and an e-signature service. Your client needs a phone or computer and access to their email. They don't need a printer, a scanner or special software.",
        },
        {
          type: "p",
          text: "Two shortcuts look easier but cause problems. Emailing a PDF and asking the client to print, sign and scan it is slow, and the copy that comes back is often crooked, cut off or hard to read. Pasting a picture of a signature into a PDF is quick, but anyone can paste a picture, and nothing records who did it or when.",
        },
        {
          type: "p",
          text: "An e-signature service fixes both. It sends each signer their own link, confirms who they are, asks them to agree to sign electronically, and keeps a timestamped record of every step alongside the signed file.",
        },
      ],
    },
    {
      heading: "Steps 1 and 2: prepare the PDF and decide who signs",
      blocks: [
        {
          type: "h3",
          text: "Step 1: Prepare the contract PDF",
        },
        {
          type: "p",
          text: "Send only the final version. Once a document is out for signature, you should not change it, so check it now as if the client were reading it in front of you.",
        },
        {
          type: "list",
          items: [
            "**Fill every blank.** Price, payment schedule, start and completion dates, scope and exclusions. Never leave a line to \"fill in later\".",
            "**Check names and addresses.** Use the clients' full legal names and the exact job address.",
            "**Number the pages.** \"Page 2 of 6\" on every page makes it obvious if a page is missing or swapped.",
            "**Include signature lines.** Each signer gets a line with their printed name under it, so the fields have an obvious home.",
            "**Export, don't photograph.** In your word processor, use Save as PDF or Export to PDF. For a paper contract, scan it flat in good light, or use a phone scanning app, not a casual photo.",
            "**Open it on a phone.** Most clients will sign on one, so make sure the text is readable when zoomed.",
          ],
        },
        {
          type: "h3",
          text: "Step 2: Decide who signs, and in what order",
        },
        {
          type: "p",
          text: "Everyone who is a party to the contract should sign. On a homeowner job that usually means every owner of the property, for example both spouses if both are on the title. For a business client, it is the person with authority to sign contracts for that business. On your side, it is you or whoever is authorized to sign for your company.",
        },
        {
          type: "p",
          text: "Get each signer's own email address, not one shared inbox, so each person signs from their own link. Then decide the order. Many contractors sign first, so the client receives a contract the contractor has already committed to.",
        },
      ],
    },
    {
      heading: "Step 3: place fields and add your signature to the PDF",
      blocks: [
        {
          type: "p",
          text: "Fields are the boxes each signer fills in. Every field belongs to one signer, so the service knows whose turn it is and what they must complete. Place each field right next to the line it belongs to.",
        },
        {
          type: "table",
          caption: "The fields most contracts need",
          head: ["Field", "Where it goes", "Why"],
          rows: [
            ["Signature", "On each signer's signature line", "The signature itself"],
            ["Date signed", "Next to each signature", "Shows when each person agreed"],
            ["Printed name", "Under the signature", "Makes a hand-drawn signature readable"],
            ["Initials", "At the bottom of each page", "Shows the signer saw every page"],
            ["Checkbox", "Next to options the client chooses", "Records choices such as an optional upgrade"],
            ["Text", "Anywhere the client must write something", "For details only the client can supply"],
          ],
        },
        {
          type: "p",
          text: "To add your own signature to a PDF, adopt it once in the e-signature service by drawing, typing or uploading it, then apply it to your fields. Never fill in a client's fields for them. Each person must complete their own.",
        },
        {
          type: "screenshot",
          screen: "addFields",
          caption: "Placing Sign and Date signed fields for a client on an uploaded PDF in the Truss iPhone app.",
        },
      ],
    },
    {
      heading: "Steps 4 and 5: send for signature and verify identity",
      blocks: [
        {
          type: "h3",
          text: "Step 4: Send the document for signature",
        },
        {
          type: "p",
          text: "When you request a signature, the service emails each signer a private link. Add a one-line note so the client knows what it is, such as \"Here's the contract for your deck we discussed Tuesday.\" It also helps to text the client that the email is coming, so it doesn't sit unread in a spam folder.",
        },
        {
          type: "p",
          text: "Your client can sign the contract on their phone: they open the link, read the document, and tap each field. If they have questions, answer them before they sign rather than after.",
        },
        {
          type: "h3",
          text: "Step 5: Verify identity and consent",
        },
        {
          type: "p",
          text: "A good service checks that the person signing is the person you sent it to, often with a one-time code sent to their email. It also asks them to agree to sign electronically. Under the federal ESIGN Act, when a law requires information to be given to a consumer in writing, an electronic copy only counts if the consumer consented after a clear disclosure, so that consent screen matters.",
        },
        {
          type: "p",
          text: "If a client hasn't signed after a day or two, follow up in person or by phone. A short call usually clears up whatever is holding them back, whether that is a question about the price or an email they never saw.",
        },
      ],
    },
    {
      heading: "Step 6: keep the signed copy and the audit trail",
      blocks: [
        {
          type: "p",
          text: "When the last person signs, save the finished file and make sure every signer has a copy. Store it with the job, not only in your email, and keep it for as long as you might need to prove what was agreed. Warranty claims and disputes can come up years after a job ends.",
        },
        {
          type: "table",
          caption: "What to keep after a contract is signed online",
          head: ["Record", "What it proves"],
          rows: [
            ["Signed PDF", "What both sides agreed to, with every field filled in"],
            ["Audit trail", "Who was sent the document, opened it, verified, consented and signed, with times"],
            ["Certificate of completion", "A summary page of the signers and signing events, often attached to the PDF"],
            ["File fingerprint (hash)", "That the signed file has not been changed since it was completed"],
          ],
        },
        {
          type: "p",
          text: "If you find a mistake after signing, don't edit the signed file. Fix it with a signed amendment or a [change order](/guides/how-to-write-a-change-order), so both versions and the reason for the change are on record.",
        },
      ],
    },
    {
      heading: "Is a contract signed online legally binding?",
      blocks: [
        {
          type: "p",
          text: "In most cases, yes. The federal ESIGN Act of 2000 says a contract may not be denied legal effect solely because an electronic signature or record was used to form it. Nearly every state has adopted the Uniform Electronic Transactions Act (UETA), and New York has its own Electronic Signatures and Records Act with the same effect.",
        },
        {
          type: "p",
          text: "There are exceptions, including wills, family law matters and certain notices such as foreclosure and eviction notices. Ordinary construction contracts, estimates and change orders are not on that list. Read more in [is an electronic signature legally binding](/guides/is-an-electronic-signature-legally-binding).",
        },
        {
          type: "note",
          title: "General information, not legal advice",
          text: "If you are unsure whether a particular document can be signed electronically in your state, ask a lawyer.",
        },
      ],
    },
    {
      heading: "Getting contracts signed online with Truss",
      blocks: [
        {
          type: "p",
          text: "Truss is one way to do all six steps from an iPhone or a web browser. You upload your own PDF: scan paper with the iPhone camera, pick photos, choose a file, or drag a PDF onto the page in the [web app](/web-app). Then you place signature, initials, date signed, name, text and checkbox fields for each signer, and Truss can suggest where they go.",
        },
        {
          type: "p",
          text: "You sign first with your saved signature, then your clients sign in the order you set, each emailed when it is their turn. You can also text the link from your own phone or copy it. Clients need no account: they confirm a 6-digit code sent to their email, agree to sign electronically, and draw, type or upload their signature. They can also decline and give a reason.",
        },
        {
          type: "p",
          text: "When everyone has signed, Truss seals the PDF, attaches a certificate of completion, records an audit trail with the time, IP address and browser for each event, and emails the signed PDF to every signer. Truss's signing flow is intended to satisfy ESIGN and UETA. There are no automatic reminders, so follow up with Resend or a text.",
        },
        {
          type: "p",
          text: "The Free plan sends 3 documents a month for signature. Pro ($19.99 a month) and Business ($49.99 a month) send unlimited documents. See [e-signature in Truss](/e-signature) for the details.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "How do I get a client to sign a contract online?",
      a: "Save the contract as a PDF, upload it to an e-signature service, place signature and date fields for the client, and send. The client gets a link by email, confirms who they are, and signs on their phone or computer. You both get the signed copy when they finish.",
    },
    {
      q: "What if my client isn't comfortable signing online?",
      a: "Walk them through it. Sit with them on site while they open the link on their own phone, or stay on a call while they sign. The signing page opens in a web browser, with no app to install, and you can still sign on paper if they insist.",
    },
    {
      q: "How do I add my signature to a PDF?",
      a: "Open the PDF in an e-signature service, place a signature field for yourself, and adopt a signature by drawing, typing or uploading it. Most services save it so you can reuse it on the next document. Avoid pasting a signature image with a PDF editor, because it leaves no record of who added it.",
    },
    {
      q: "What should I do if I spot a mistake after sending the contract?",
      a: "Stop the signing and send a corrected version if nobody has signed yet. In Truss you can void a sent document only until someone signs, and you always sign first, so proofread before you sign. Once a contract is fully signed, fix it with a signed amendment or change order.",
    },
    {
      q: "Does each signer need their own email address?",
      a: "It is the safest way. Each signer gets their own link and, with most services, a code sent to their own email to prove it is them. A shared email makes it hard to show which person actually signed.",
    },
    {
      q: "Can I get a contract signed online for free?",
      a: "Yes, within limits. Truss's Free plan sends 3 documents a month for signature, and resends and drafts don't count toward that. Pro and Business send unlimited documents.",
    },
  ],
  related: [
    "/e-signature",
    "/estimates-and-contracts",
    "/guides/is-an-electronic-signature-legally-binding",
    "/guides/how-to-write-a-change-order",
    "/iphone-app",
    "/compare/docusign",
  ],
  updated: "2026-12-19",
  ogLine: "Get a contract signed online",
};

export default page;

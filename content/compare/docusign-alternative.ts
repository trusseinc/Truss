import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/docusign-alternative",
  kind: "compare",
  title: "DocuSign Alternative for Contractors | Truss",
  description:
    "A DocuSign alternative for contractors: when switching to Truss makes sense, when it doesn't, how to switch, and what changes for your clients.",
  navLabel: "DocuSign alternative",
  blurb: "When moving from DocuSign to Truss makes sense, how to switch, and what your clients will notice.",
  eyebrow: "DocuSign alternative",
  h1: "A DocuSign alternative built for contractors",
  intro:
    "If you mostly send contracts, estimates and change orders, then chase the invoice in another app, Truss does both jobs in one place. This page helps you decide whether to switch, and how to do it.",
  hero: {
    screen: "addFields",
    caption:
      "Placing Sign and Date signed fields for a client on an uploaded contract in the Truss iPhone app.",
  },
  steps: [
    {
      title: "Save your documents as PDFs",
      text: "Gather the blank contract, estimate and change order forms you send, as PDF files.",
    },
    {
      title: "Set up your company",
      text: "Create a Truss account, add your logo, and connect Stripe if you want online payments.",
    },
    {
      title: "Send the next job from Truss",
      text: "Upload the PDF, place fields or let auto-place suggest them, sign, and send it to your client.",
    },
    {
      title: "Wind down the old plan",
      text: "Keep copies of your completed agreements, and cancel when your current DocuSign term allows.",
    },
  ],
  sections: [
    {
      heading: "Why contractors look for a DocuSign alternative",
      blocks: [
        {
          type: "p",
          text: "Most contractors who look for a DocuSign alternative are not unhappy with signing. They are juggling: the contract gets signed in one app, the change order on paper, and the invoice goes out from a third tool, so nobody can see the real job total.",
        },
        {
          type: "p",
          text: "Truss is a smaller product aimed at that gap. A signed contract sets the job, signed change orders move the job total, and invoices bill against it. Your client pays by card or bank from the invoice email. If that is the problem you have, an alternative built for contractors may fit better than a general signing tool.",
        },
        {
          type: "note",
          title: "Trademark note",
          text: "Truss is not affiliated with DocuSign. DocuSign is a trademark of its owner.",
        },
      ],
    },
    {
      heading: "When switching from DocuSign makes sense",
      blocks: [
        {
          type: "p",
          text: "Switching tends to make sense when your business looks like this:",
        },
        {
          type: "list",
          items: [
            "You are a US contractor and your clients are homeowners or small businesses in the US.",
            "You send one document to one client, or a few signers, at a time.",
            "You already have contract and estimate documents you like and don't need templates.",
            "You want to invoice and take card or bank payments without a separate app.",
            "Change orders are a regular part of your jobs and you want them to update the total.",
            "You would rather pay month to month than commit to a year.",
          ],
        },
      ],
    },
    {
      heading: "When to stay with DocuSign",
      blocks: [
        {
          type: "p",
          text: "Some businesses should not switch, and it is better to know before you move anything.",
        },
        {
          type: "list",
          items: [
            "**You rely on integrations.** DocuSign lists 1000+ pre-built integrations as of December 2026. Truss has none, including no accounting software connection.",
            "**You send the same form to many people.** DocuSign lists bulk send on Business Pro. Truss has no bulk send.",
            "**You depend on shared templates.** Truss has no templates; each document starts from a PDF you upload.",
            "**Your clients must sign before you.** In Truss you always sign first. There is no other signing order.",
            "**Your crew uses iPad or Android apps.** Truss has an iPhone app and a web app, and no native iPad or Android app.",
            "**You work outside the US.** Truss is built for US businesses only.",
          ],
        },
      ],
    },
    {
      heading: "How to switch from DocuSign to Truss",
      blocks: [
        {
          type: "p",
          text: "There is no import from DocuSign, and you don't need one. Truss works with plain PDFs, so the move is mostly about collecting files and changing where you send the next job from.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Keep your records.** Before you cancel anything, save your own copies of completed DocuSign agreements you may need later.",
            "**Collect your blank forms as PDFs.** Export your contract, estimate and change order forms from the program you write them in.",
            "**Set up Truss.** Add your company details, logo and brand color, and connect Stripe under ways to get paid. You can also list Zelle, Venmo or other handles.",
            "**Add clients and open jobs** for the work that is starting now, rather than moving finished work over.",
            "**Send your first document.** Upload the PDF, place the fields (copy initials to every page in one step), sign, and send.",
            "**Check your DocuSign term.** As of December 2026, DocuSign's listed plan prices are on an annual commitment, so note when yours ends before you cancel.",
          ],
        },
        {
          type: "table",
          caption: "What you used in DocuSign, and the closest thing in Truss",
          head: ["In DocuSign", "In Truss"],
          rows: [
            ["A saved template", "Upload the same PDF each time; auto-place can suggest the fields"],
            ["Envelope with recipients", "A document with signers: you first, then clients in your order"],
            ["SMS delivery", "Text the link yourself from your own phone"],
            ["A separate invoicing tool", "Invoices on the same job, paid by card or bank"],
            ["Annual plan", "Monthly or yearly Truss plan, 14-day free trial on Pro and Business"],
          ],
        },
      ],
    },
    {
      heading: "What changes for your clients when you switch",
      blocks: [
        {
          type: "p",
          text: "For your clients, very little gets harder. They still sign from a link, on any phone or computer, without an account. A few details are different, and it helps to mention them on the first job.",
        },
        {
          type: "list",
          items: [
            "The email comes from Truss, carries your logo and color, and replies go to your company email.",
            "Before signing, they type a 6-digit code that Truss emails them, then agree to sign electronically.",
            "They adopt a signature by drawing it, typing it, or uploading an image, and type their own name and date.",
            "Your signature is already on the document when it reaches them, because you sign first.",
            "When everyone has signed, they receive the signed PDF with a certificate of completion attached.",
            "Invoices arrive with a Pay with bank or card button, so paying happens from the same kind of link.",
          ],
        },
        {
          type: "p",
          text: "If you text links, they now come from your own number, which clients often recognize faster than an automated message. The steps are in our guide to [getting a contract signed online](/guides/how-to-get-a-contract-signed-online).",
        },
      ],
    },
    {
      heading: "What a DocuSign alternative costs with Truss",
      blocks: [
        {
          type: "p",
          text: "Truss has a Free plan with 3 documents sent a month and unlimited invoices. Pro is $19.99 a month or $215.89 a year for up to 5 users, and Business is $49.99 a month or $539.89 a year for up to 100, with extra users at $9.99 a month. Card and bank payments carry a 1% Truss fee plus Stripe's processing fees, paid by you.",
        },
        {
          type: "p",
          text: "For DocuSign's prices next to these, plan by plan, see [Truss vs DocuSign](/compare/docusign), or DocuSign's own [pricing page](https://ecom.docusign.com/plans-and-pricing/esignature). For every Truss detail, see [pricing](/pricing).",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Is there a cheaper alternative to DocuSign?",
      a: "Compare the prices directly. As of December 2026, DocuSign lists Personal at $11 a month on an annual commitment and Standard at $30 per user per month. Truss has a Free plan, Pro at $19.99 a month for up to 5 users, and Business at $49.99 a month, with extra users at $9.99 a month.",
    },
    {
      q: "What are some apps like DocuSign for contractors?",
      a: "Look for an app that lets clients sign without an account, keeps an audit trail and certificate, and handles the rest of your paperwork. Truss does e-signature plus invoices, payments and change orders on each job, for US contractors on iPhone and the web.",
    },
    {
      q: "Can I import my DocuSign templates into Truss?",
      a: "No. Truss has no templates and no DocuSign import. Save each form as a PDF and upload it when you send; auto-place can suggest where the fields go.",
    },
    {
      q: "Will my clients have to create a Truss account?",
      a: "No. Clients sign and pay from a private link without an account. They confirm a code sent to their email before signing.",
    },
    {
      q: "Can I try Truss before I cancel DocuSign?",
      a: "Yes. The Free plan lets you send 3 documents a month at no cost, and Pro and Business start with a 14-day free trial. You can run both while your DocuSign term finishes.",
    },
    {
      q: "Is Truss a good DocuSign alternative for small business?",
      a: "It depends on the business. Truss is built for US contractors who send their own PDFs and want invoices and payments in the same app. If you need integrations, templates, bulk send or Android apps, it is not a good fit.",
    },
  ],
  related: ["/compare/docusign", "/e-signature", "/pricing", "/guides/how-to-get-a-contract-signed-online", "/for/contractors"],
  updated: "2026-12-19",
  ogLine: "A DocuSign alternative for contractors",
};

export default page;

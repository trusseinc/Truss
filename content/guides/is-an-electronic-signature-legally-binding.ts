import type { ContentPage } from "@/lib/content/types";

const page: ContentPage = {
  path: "/guides/is-an-electronic-signature-legally-binding",
  kind: "guide",
  title: "Is an Electronic Signature Legally Binding? | Truss",
  description:
    "Is an e-signature legally binding in the US? What the ESIGN Act and UETA say, which documents are excluded, and what makes an e-signature hold up.",
  navLabel: "Are e-signatures legally binding?",
  blurb: "What the ESIGN Act, UETA and New York law say about electronic signatures, and what makes one hold up.",
  eyebrow: "Guide",
  h1: "Is an electronic signature legally binding?",
  intro:
    "In the US, an electronic signature generally has the same legal effect as a signature in ink. This guide explains the federal and state laws behind that rule, the documents they leave out, and the records that make an e-signature hold up if it is ever questioned.",
  summary:
    "Yes, for most business documents in the US. The federal ESIGN Act says a signature or contract cannot be denied legal effect just because it is electronic, and state laws based on UETA (and New York's own law) say the same. Some documents, such as wills and certain notices, are excluded. In practice, an e-signature holds up most reliably when you can show the signer meant to sign, agreed to sign electronically, was who they said they were, and that the document has not changed since.",
  hero: {
    screen: "web-recipients",
    caption:
      "A contract waiting for the client's signature in the Truss web app, with options to text or copy their private signing link.",
  },
  sections: [
    {
      heading: "The short answer: is an e-signature legally binding?",
      blocks: [
        {
          type: "note",
          title: "General information, not legal advice",
          text: "This guide explains US law in general terms. It is not legal advice for your situation. If a particular document or dispute matters, talk to a lawyer licensed in your state.",
        },
        {
          type: "p",
          text: "An electronic signature is generally legally binding in the US for contracts, estimates, change orders and most other business records. Two layers of law make that so: a federal statute, the ESIGN Act, and state statutes, most of them based on a model law called UETA.",
        },
        {
          type: "p",
          text: "\"Legally binding\" does not mean \"impossible to challenge.\" A paper signature can be disputed too. What the law does is stop anyone from rejecting a signature only because it was made on a screen. Whether a specific signature holds up then depends on evidence, which is where your signing process matters.",
        },
      ],
    },
    {
      heading: "The ESIGN Act: the federal rule for electronic signatures",
      blocks: [
        {
          type: "p",
          text: "The Electronic Signatures in Global and National Commerce Act, usually called the **ESIGN Act**, is codified at [15 U.S.C. § 7001](https://www.law.cornell.edu/uscode/text/15/7001) and following sections. It was enacted as Public Law 106-229, signed on June 30, 2000, and generally took effect on October 1, 2000.",
        },
        {
          type: "p",
          text: "Its core rule, in section 7001(a), covers transactions in or affecting interstate or foreign commerce. For those, a signature, contract or other record may not be denied legal effect, validity or enforceability solely because it is in electronic form. A contract also may not be denied legal effect solely because an electronic signature or record was used to form it.",
        },
        {
          type: "h3",
          text: "Consumer consent under § 7001(c)",
        },
        {
          type: "p",
          text: "ESIGN adds an extra step when a law requires that information be given to a consumer in writing. In that case an electronic record counts only if the consumer agreed to receive it electronically. In plain words, before agreeing, the consumer must be told clearly:",
        },
        {
          type: "list",
          items: [
            "that they have the right to get the record on paper;",
            "that they can withdraw their consent, and what happens or what it costs if they do;",
            "whether the consent covers just this transaction or a category of records;",
            "how to withdraw consent, update their contact details, and ask for a paper copy, and whether there is a fee;",
            "what hardware and software they need to open and keep the records.",
          ],
        },
        {
          type: "p",
          text: "The consumer must then consent electronically in a way that reasonably shows they can access the records in the form you will use. If you later change the technology in a way that creates a real risk they cannot open or keep the records, they must be told and allowed to withdraw without a fee. Most homeowners are consumers, so this matters for residential contractors.",
        },
      ],
    },
    {
      heading: "Which documents cannot be signed electronically under ESIGN",
      blocks: [
        {
          type: "p",
          text: "ESIGN does not apply to everything. Section [15 U.S.C. § 7003](https://www.law.cornell.edu/uscode/text/15/7003) lists exceptions, where other law still decides whether an electronic version is allowed. The main ones are:",
        },
        {
          type: "list",
          items: [
            "wills, codicils and testamentary trusts;",
            "adoption, divorce and other family-law matters;",
            "court orders, notices and official court documents;",
            "notices that utility service such as water, heat or power will be cut off;",
            "notices of default, acceleration, repossession, foreclosure, eviction or the right to cure, under a credit agreement secured by, or a rental agreement for, a primary residence;",
            "notices cancelling health or life insurance benefits (annuities aside);",
            "product recall or material failure notices that risk health or safety;",
            "documents that must accompany the transport or handling of hazardous materials, pesticides or other toxic or dangerous materials;",
            "most of the Uniform Commercial Code, with listed exceptions such as Articles 2 and 2A.",
          ],
        },
        {
          type: "p",
          text: "Ordinary contractor paperwork, such as estimates, contracts and change orders, is not on this list. Laws that say what a home-improvement contract must contain still apply, though. Signing electronically does not remove a required notice or clause; it only changes how the document is signed.",
        },
      ],
    },
    {
      heading: "UETA and state e-signature laws, including New York",
      blocks: [
        {
          type: "p",
          text: "The **Uniform Electronic Transactions Act (UETA)** is a model law from 1999 written by the Uniform Law Commission. The Commission describes it as establishing the legal equivalence of electronic records and signatures with paper writings and handwritten signatures. Nearly every state has adopted a version of it, and it governs many transactions inside a single state.",
        },
        {
          type: "p",
          text: "New York took its own path. Its **Electronic Signatures and Records Act** is in Article 3 of the State Technology Law. [Section 304](https://www.nysenate.gov/legislation/laws/STT/304) says an electronic signature may be used in place of a signature affixed by hand, with the same validity and effect.",
        },
        {
          type: "table",
          caption: "The main US e-signature laws at a glance",
          head: ["Law", "Level", "What it does"],
          rows: [
            ["ESIGN Act (15 U.S.C. § 7001)", "Federal", "Signatures and records in interstate commerce cannot be refused solely for being electronic; consumer consent rules"],
            ["UETA (1999)", "State (adopted by nearly every state)", "Treats electronic records and signatures as equal to paper and ink"],
            ["NY Electronic Signatures and Records Act", "New York", "An e-signature has the same validity and effect as one by hand (Technology Law § 304)"],
          ],
        },
      ],
    },
    {
      heading: "What makes a legally binding e-signature hold up in practice",
      blocks: [
        {
          type: "p",
          text: "The laws say an e-signature counts. If it is ever disputed, you still have to show what happened. Five things carry most of the weight:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Intent to sign.** The signer took a deliberate action, such as drawing or adopting a signature and pressing a clearly labelled button, that shows they meant to sign this document.",
            "**Consent to do business electronically.** The signer agreed to use electronic records and signatures, and for consumers, got the disclosures described above.",
            "**Attribution and identity.** You can tie the signature to a person, for example by a code sent to their email, plus a log of when and from where they signed.",
            "**Record integrity.** You can show the document was not changed after signing. A sealed final PDF and a cryptographic fingerprint of it do this well.",
            "**Retention and access.** Every party can get an accurate copy, and you can produce it years later in a form anyone can open.",
          ],
        },
        {
          type: "p",
          text: "An **audit trail** ties these together. A good one records each step (sent, viewed, consented, identity checked, signed) with a time stamp, an IP address and the browser used. A **signed PDF certificate** summarizes that trail and travels with the document, so you do not need the app that produced it to show what happened.",
        },
        {
          type: "p",
          text: "Some habits help as well: sign the document yourself so the client receives something you have committed to, send each signer their own link rather than a shared one, and never edit a document after someone has signed it. If the terms change, sign a new document or a [change order](/guides/how-to-write-a-change-order).",
        },
      ],
    },
    {
      heading: "How Truss's signing flow lines up with these points",
      blocks: [
        {
          type: "p",
          text: "Truss is an [e-signature](/e-signature) app for contractors. Its signing flow is intended to satisfy ESIGN and UETA. No app can promise how a court will rule, but this is how each piece maps to the points above.",
        },
        {
          type: "table",
          caption: "Truss's signing records, matched to what an e-signature needs",
          head: ["What matters", "What Truss does"],
          rows: [
            ["Intent", "The signer adopts a signature (draw, type or upload) and taps each field to sign"],
            ["Consent", "A one-time consent disclosure and an \"I agree to sign electronically\" checkbox before signing"],
            ["Identity", "Each client confirms a 6-digit code sent to their email; the contractor signs from their signed-in account"],
            ["Audit trail", "Each event recorded with its time, IP address and browser"],
            ["Integrity", "Fields flattened into the PDF, a certificate of completion attached, and a SHA-256 fingerprint of the final file stored so it can be re-checked"],
            ["Retention", "The signed PDF is emailed to every signer; completed signed documents are kept at least 7 years"],
          ],
        },
        {
          type: "p",
          text: "A sent document is locked, so every signer signs the same thing. You always sign first, then clients sign in the order you set. Clients sign from a private link with no account, and they can decline with a reason. See [how to get a contract signed online](/guides/how-to-get-a-contract-signed-online) for the full walk-through.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Is a typed name a valid ESIGN Act signature?",
      a: "It can be. US law focuses on whether the person intended to sign and agreed to sign electronically, not on what the signature looks like. A typed name backed by consent, identity checks and an audit trail is much easier to defend than a name typed into an email.",
    },
    {
      q: "Is a signature on a texted photo of a contract legally binding?",
      a: "It may be, but it is weak evidence. A photo does not show who signed, when, or whether the pages were changed. A signing process with an email code, an audit trail and a sealed PDF gives you far more to point to.",
    },
    {
      q: "Does the ESIGN Act apply to home-improvement contracts?",
      a: "Generally yes, when the transaction affects interstate commerce, and state law based on UETA (or New York's law) covers the rest. Home-improvement contracts are not among the § 7003 exceptions. Your state may still require specific notices or wording in the contract itself.",
    },
    {
      q: "What is an audit trail for a signature?",
      a: "It is a log of every step in a document's signing: when it was sent, viewed, consented to, verified and signed, with times and technical details such as IP address and browser. It is the main evidence that a specific person signed a specific document.",
    },
    {
      q: "What is a certificate of completion on a signed PDF?",
      a: "It is a summary page attached to the signed document that lists the signers, the key times and the audit trail. In Truss it is appended to the final PDF and can also be downloaded on its own.",
    },
    {
      q: "Can I get a client's consent to sign electronically by text message?",
      a: "Consent should be clear and recorded. A text saying \"OK\" is hard to prove later and does not include the disclosures consumers are owed. Using a signing flow with a written consent notice and a checkbox gives you a record.",
    },
    {
      q: "Do I still need a paper copy of an e-signed contract?",
      a: "Usually not. ESIGN and UETA exist so electronic records can stand in for paper, so what matters is an accurate copy every party can open later. Keep the signed PDF and its certificate somewhere safe, and make sure the client has their own copy.",
    },
  ],
  related: [
    "/e-signature",
    "/guides/how-to-get-a-contract-signed-online",
    "/estimates-and-contracts",
    "/guides/estimate-vs-quote-vs-contract",
    "/compare/docusign",
  ],
  updated: "2026-12-19",
  ogLine: "Are e-signatures legally binding?",
};

export default page;

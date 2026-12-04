import type { TradePageData } from "@/lib/tradePages";
import { CONTENT_PRICING_COPY } from "@/lib/promo";

export const forKitchenBathroomFittersPage: TradePageData = {
  slug: "kitchenBathroomFitters",
  route: "/for-kitchen-bathroom-fitters",
  linkLabel: "Kitchen & bathroom fitters",
  tradeSingular: "kitchen & bathroom fitter",
  tradePlural: "kitchen & bathroom fitters",
  title: "Kitchen & Bathroom Fitter Quote App | GraftMate",
  description:
    "Quote bathroom and kitchen installs line by line, with materials, labour and VAT, and chase sign-off by email in one inbox.",
  eyebrow: "For UK kitchen & bathroom fitters",
  heroTitle: "Quote kitchen and bathroom installs line by line",
  subheading:
    "Units, tiling, plumbing allowances — describe the fit-out and send a clear quote with VAT before the customer shops elsewhere.",
  heroCopy:
    "Fit-out quotes need detail: supply vs fit, waste, electrics, and tiling. GraftMate helps you build line-item quotes on site, keep email with the client, and invoice when the job is signed off.",
  painIntro:
    "Customers compare multiple fitters. A clear, professional quote helps you present the install without a late-night Word session.",
  painPoints: [
    {
      title: "Detailed quotes taking too long",
      description:
        "Draft labour, materials, and sundries from your notes and send before the customer gets two more estimates.",
    },
    {
      title: "Supplier changes mid-job",
      description:
        "Keep tile choices and unit swaps in the message thread linked to the job.",
    },
    {
      title: "Deposit and final balance tracking",
      description:
        "Accepted quote to invoice with visible payment status — less chasing on follow-up messages.",
    },
  ],
  featureIntro:
    "GraftMate supports fit-out admin: detailed quotes, unified inbox, client records, and one-tap invoicing.",
  features: [
    {
      icon: "quote",
      title: "AI quote generation",
      description:
        "Describe rip-out, units, worktops, tiling, and plumbing in plain English. GraftMate drafts line items you can adjust for supply-and-fit or labour-only.",
    },
    {
      icon: "inbox",
      title: "Email in one place",
      description:
        "Chase sign-off and snag lists in one inbox tied to the customer — no switching apps.",
    },
    {
      icon: "client",
      title: "Client and job records",
      description:
        "Store measurements, quote history, and follow-ups when the customer adds a shower upgrade.",
    },
    {
      icon: "invoice",
      title: "VAT-ready invoicing",
      description:
        "Invoice from the accepted quote with the same line items and VAT breakdown.",
    },
  ],
  exampleQuotesDisclaimer:
    "Illustrative examples only. The names, figures and VAT lines below are sample data to show layout — not live customer prices and not tax advice. Confirm VAT on your own jobs with your accountant or HMRC guidance.",
  assistedPilotSetup: {
    label: "Request assisted pilot setup",
    href: "mailto:support@graftmate.net?subject=Assisted%20pilot%20setup%20%E2%80%94%20kitchen%20%26%20bathroom%20fitters",
    helperText:
      "UK support can help you trial GraftMate on a real fit-out quote — line items, VAT and email sign-off.",
  },
  exampleQuote: {
    title: "Bathroom refit — supply & fit (illustrative)",
    illustrativeCaption: "Supply & fit — illustrative sample",
    siteNotes:
      "Sample site notes: main bathroom strip-out and refit — remove suite, first and second fix, tile walls and floor, install new WC, basin vanity and shower enclosure. Make good and dispose of waste.",
    client: "Sample customer",
    location: "Reading",
    status: "Sent",
    subtotal: "£4,166.67",
    vat: "£833.33",
    vatLabel: "VAT (20%)",
    total: "£5,000.00",
    lines: [
      {
        item: "Labour",
        description:
          "Rip out, first and second fix, tile walls and floor, install suite, silicone, test.",
        qty: "1",
        unitPrice: "£2,400.00",
        total: "£2,400.00",
      },
      {
        item: "Materials",
        description: "Suite, tiles, adhesive, grout, waste, fixings, sundries.",
        qty: "1",
        unitPrice: "£1,766.67",
        total: "£1,766.67",
      },
    ],
  },
  exampleQuoteLabourOnly: {
    title: "Bathroom refit — labour only (illustrative)",
    illustrativeCaption: "Labour only — illustrative sample",
    siteNotes:
      "Sample site notes: customer-supplied suite and tiles. Strip-out, first and second fix, wall and floor tiling, silicone, testing and waste disposal.",
    client: "Sample customer",
    location: "Leeds",
    status: "Draft",
    subtotal: "£1,650.00",
    vat: "£330.00",
    vatLabel: "VAT (20%)",
    total: "£1,980.00",
    lines: [
      {
        item: "Labour",
        description:
          "Strip-out, plumbing first and second fix, tile walls and floor (customer materials), silicone, test and waste disposal.",
        qty: "1",
        unitPrice: "£1,650.00",
        total: "£1,650.00",
      },
    ],
  },
  templateSection: {
    title: "Free bathroom fitting quotation template",
    body: "A line-item quotation layout for kitchen and bathroom installs — labour, materials, and VAT. Use the same structure in GraftMate when you build your own quote.",
    preferGraftMateSuffix:
      "— describe the fit-out, review subtotal, VAT and total, then send when you are happy with the details.",
    downloads: [
      {
        label: "Word (.docx)",
        href: "#todo-bathroom-quote-word",
        placeholder: true,
      },
      {
        label: "PDF",
        href: "#todo-bathroom-quote-pdf",
        placeholder: true,
      },
    ],
  },
  pricingCopy: `${CONTENT_PRICING_COPY} One plan — quotes, clients, jobs, and invoices.`,
  faqs: [
    {
      question: "Can I split supply and fit on the quote?",
      answer:
        "Yes. Use separate line items for units, tiles, labour, and allowances so the customer sees exactly what is included.",
    },
    {
      question: "Does GraftMate replace design CAD tools?",
      answer:
        "No. GraftMate handles quoting, messages, clients, and invoicing — use your usual design and supplier tools for layouts.",
    },
    {
      question: "Can I chase sign-off over email?",
      answer:
        "Yes. Email sits in one inbox linked to the client and job.",
    },
    {
      question: "Is VAT supported on fit-out quotes?",
      answer:
        "Yes. GraftMate supports VAT-ready quoting and invoicing for UK trades.",
    },
  ],
  heroScreenshot: {
    src: "/app/clients.webp",
    alt: "GraftMate client record for a bathroom refit",
    statusBar: "#f5f3ed",
  },
};

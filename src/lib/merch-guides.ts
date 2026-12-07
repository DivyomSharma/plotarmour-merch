export type MerchGuide = {
  slug: string;
  title: string;
  description: string;
  takeaway: string;
  published: string;
  image: string;
  imageAlt: string;
  kit: { slug: string; name: string };
  sections: { heading: string; paragraphs: string[]; points?: string[] }[];
  brief: string[];
};

export const merchGuides: MerchGuide[] = [
  {
    slug: "college-fest-merch-checklist",
    title: "College Fest Merch: A Practical Ordering Checklist",
    description: "Plan bulk fest T-shirts, volunteer apparel, lanyards and totes. Get a size matrix, artwork approval checklist and quote brief for your college festival.",
    takeaway: "Start with separate counts for participants and volunteers. Decide what each group gets, collect shirt sizes and confirm your delivery deadline before asking for a bulk quote.",
    published: "2026-12-07",
    image: "/media/kits/college-fest.webp",
    imageAlt: "Illustrative college fest merchandise kit",
    kit: { slug: "college-fest", name: "College Fest Kit" },
    sections: [
      {
        heading: "Plan by who will use the merch",
        paragraphs: [
          "A participant kit and a staff uniform solve different problems. The participant kit should be easy to hand out at registration. A volunteer tee or lanyard should make it easy for attendees to spot someone who can help.",
          "For example, if you have 250 participants and 35 volunteers, keep them as two lines in your order brief even if the artwork is the same. Decide whether organisers, performers and guests belong in those counts or need a separate allocation.",
        ],
        points: ["Participants: event tee, tote or lanyard based on what they will use.", "Volunteers: a clearly distinct colour or crew mark.", "Guests and partners: a separate count only if they receive a different kit."],
      },
      {
        heading: "Collect sizes before approving the quantity",
        paragraphs: [
          "Ask for sizes against the size chart for the garment you are ordering, not an unlabeled S–XL poll. Check whether each group is getting the same fit. If registrations are still open, tell the supplier which counts are final and the date on which you can freeze the rest.",
          "Make a table with columns for group, garment, colour, size and quantity. Add any spare pieces as their own line so a second committee member can check the total. Ask about the minimum if you plan to split the order across several styles.",
        ],
      },
      {
        heading: "Get a single artwork approval",
        paragraphs: [
          "Put the fest title, date, college mark and approved sponsor logos into one artwork folder. Mark placements on front, back or sleeves, supply vector artwork when available, and name one final approver. Keep artwork revisions out of private chat threads so the wrong logo does not reach production.",
          "Ask for a mockup before approving a print run. If print colour or garment fit is critical, ask whether a sample is practical for the schedule. Do not treat a screen mockup as a fabric or fit approval.",
        ],
      },
      {
        heading: "Plan for collection day, not just delivery day",
        paragraphs: [
          "Tell the supplier the event date and the earlier date by which your team needs the boxes. Give the receiving pincode, contact arrangement and any gate or loading instructions. Ask for the packing split you need: by size, participant group or distribution desk.",
          "Compare written quotes against the same quantities and specs. Check fabric or style, artwork placements, packing, delivery and taxes separately so you are comparing the same order. Get the final dispatch plan in writing after the specifications are fixed.",
        ],
      },
    ],
    brief: ["College or event name, event date and the date boxes must arrive", "Participant and volunteer totals, item mix and size split", "Artwork files, sponsor placements and one final approver", "Delivery pincode, receiver and packing split"],
  },
  {
    slug: "employee-welcome-kit-checklist",
    title: "Employee Welcome Kits: An Ordering Checklist for HR",
    description: "Plan a bulk welcome kit around new-joiner cohorts, apparel sizes, packaging and delivery. Use a reusable brief for office or distributed teams.",
    takeaway: "Define a core kit that works for every joiner, separate size-dependent items, and choose whether the batch goes to one office or multiple destinations before asking for a quote.",
    published: "2026-12-07",
    image: "/media/kits/employee-welcome.webp",
    imageAlt: "Illustrative employee welcome kit with apparel and accessories",
    kit: { slug: "employee-welcome", name: "Employee Welcome Kit" },
    sections: [
      {
        heading: "Build the kit around the first week",
        paragraphs: [
          "Ask what a new joiner is likely to use in their first week rather than starting from a long product list. A bottle, notebook and welcome card can form a simple core kit. A branded tee or hoodie can be an optional layer if you have time to collect sizes.",
          "A core kit makes it easier to onboard someone at short notice. Treat leadership gifts, event merchandise and team-specific items as separate versions only if the recipient experience really needs to differ.",
        ],
      },
      {
        heading: "Build a count for each joining cohort",
        paragraphs: [
          "Share the next confirmed headcount and any additional batches you are planning. Separate special sizes and spares instead of hiding them inside the overall count. Specify whether the same artwork should be reused for future cohorts.",
          "Illustrative brief: 40 joiners across a first cohort of 18 and a second cohort of 22. All get the same core items; apparel is packed by size. Ask whether everything should be produced together or whether separate production and dispatch for the second cohort better fits your dates.",
        ],
      },
      {
        heading: "Choose one delivery model before quoting",
        paragraphs: [
          "For office delivery, provide city and pincode counts, receiving dates, and whether boxes need to be sorted by team. For distributed delivery, first ask how addresses will be exchanged securely, who will confirm them, and how failed deliveries are handled.",
          "Avoid attaching personal addresses to a first enquiry. City and pincode information is enough to discuss delivery options; share recipient data only through a route you have agreed for fulfilment.",
        ],
      },
      {
        heading: "Approve the contents, then the packaging",
        paragraphs: [
          "Ask for a line-by-line kit list including item specification, logo placement, packaging, inserts and the agreed delivery model. Confirm garment fit and the actual size split before making personalised labels. If the kit ships individually, review the outer pack as part of the approval.",
          "For repeat runs, save the final artwork revision, packing instructions and contact who approves replacements. Ask how any substitutions will be handled so a later batch still feels like the same kit.",
        ],
      },
    ],
    brief: ["First and later joining dates and headcounts", "Core items, optional apparel and size assortment", "Logo, welcome note and packaging preferences", "Delivery cities or pincodes, dates and packing model"],
  },
];

export function getMerchGuide(slug: string) {
  return merchGuides.find((guide) => guide.slug === slug);
}

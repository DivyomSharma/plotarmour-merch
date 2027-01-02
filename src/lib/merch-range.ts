import { catalogProducts } from "@/lib/product-catalog";
import { kits } from "@/lib/kits";
import { outerwearStyles } from "@/lib/outerwear";
import { promotionalOptions, promotionalExisting } from "@/lib/promotional-range";
import type { CatalogueEntry } from "@/components/catalogue-browser";

export const catalogueGroups = [
  "Tops, polos & caps", "Hoodies, jackets & bottoms", "Bags & travel", "Bottles, mugs & tumblers",
  "Stationery & desk", "Tech accessories", "Event & print essentials", "Packaging", "Gift sets & home", "Ready-made kits",
] as const;
type Group = (typeof catalogueGroups)[number];
type RangeItem = [id: string, name: string, detail: string, search?: string];

// Product families are made-to-quote options, not SKU availability or supplier inventories.
const expandedRange: Partial<Record<Group, RangeItem[]>> = {
  "Tops, polos & caps": [
    ["ringer-tee", "Ringer T-shirt", "Contrast neck and sleeve trim for team or retro merch.", "contrast collar cuffs tee"],
    ["slub-tee", "Boxy slub T-shirt", "Textured fabric and a boxy cut for streetwear labels.", "slub boxy tee"],
    ["baby-tee", "Fitted baby tee", "Shorter fitted T-shirt for custom collections.", "women crop cropped top"],
    ["waffle-tee", "Waffle-knit top", "Visible waffle texture for a more structured casual top.", "waffle thermal knit"],
    ["oxford-shirt", "Boxy Oxford shirt", "Relaxed woven button-up for a branded collection.", "oxford formal casual collar woven"],
    ["raw-hem-tee", "Raw-hem boxy T-shirt", "A heavyweight, relaxed T-shirt with an unfinished hem.", "raw hem streetwear 240 gsm"],
    ["raglan-tee", "Raglan T-shirt", "A relaxed style with seams running diagonally from the neckline.", "contrast raglan terry 240 gsm"],
    ["ombre-tee", "Ombré oversized T-shirt", "A tonal fade on a relaxed tee; confirm the colour combination with your quote.", "ombre fade french terry 240 gsm"],
    ["waffle-long-sleeve", "Waffle-knit long-sleeve tee", "A textured long sleeve with standard, raglan or washed options to check.", "thermals acid wash 240 gsm"],
    ["henley-top", "Waffle-knit Henley", "A textured casual top with a short button placket.", "henley waffle 240 gsm"],
    ["ribbed-tank", "Ribbed tank top", "Rib-knit sleeveless top for custom clothing runs.", "vest sleeveless knit 350 gsm"],
    ["terry-tank", "French terry tank top", "Sleeveless terry top. Ask about solid and washed finishes.", "acid wash vest sleeveless 240 gsm"],
    ["terry-shirt", "Boxy French terry shirt", "A relaxed heavyweight shirt, distinct from a woven Oxford.", "button up terry box fit 240 gsm"],
    ["cap", "Branded cap", "A cap for team uniforms, launches or event giveaways.", "baseball headwear embroidery"],
  ],
  "Hoodies, jackets & bottoms": [
    ["boxy-hoodie", "Boxy pullover hoodie", "A wide, relaxed shape for streetwear and collection launches.", "heavyweight 350 360 gsm pullover"],
    ["dual-zip-hoodie", "Boxy dual-zip hoodie", "A heavyweight hoodie with a two-way front zip.", "zipper 360 gsm"],
    ["washed-hoodie", "Washed oversized hoodie", "An oversized cut for a faded, worn-in look.", "acid wash distressed vintage 350 gsm"],
    ["heavyweight-zip-hoodie", "Heavyweight zip hoodie", "A zip-front layer for a more substantial winter delivery.", "zipper 350 gsm"],
    ["heavyweight-sweatshirt", "Heavyweight crewneck sweatshirt", "A warm pullover layer without a hood.", "sweater 350 gsm"],
    ["sweatpants", "Sweatpants & joggers", "Pair with tees or hoodies for a coordinated sweats set.", "trackpants track pants bottoms"],
  ],
  "Bags & travel": [
    ["cotton-tote", "Cotton tote bag", "A lightweight carry bag for conferences, events and retail.", "canvas tote cloth shopper"],
    ["jute-bag", "Jute carry bag", "Textured reusable bag for gifts, events or retail packing.", "jute tote"],
    ["laptop-backpack", "Laptop backpack", "A laptop-carry format for team kits and workplace gifting.", "rucksack bag"],
    ["laptop-sleeve", "Laptop sleeve", "A slip-in cover for employee kits or event giveaways.", "laptop case pouch cover"],
    ["accessory-pouch", "Accessory pouch", "A small zip pouch for stationery, cables or travel items.", "pencil case organizer organiser"],
    ["luggage-tag", "Luggage tag", "A luggage identifier for delegate, travel and team kits.", "baggage"],
    ["passport-holder", "Passport holder", "A travel accessory for corporate gifting.", "travel wallet leatherette"],
    ["cardholder", "Wallet or cardholder", "A compact gift for keeping cards and business essentials.", "business card holder wallet leatherette"],
  ],
  "Bottles, mugs & tumblers": [
    ["steel-bottle", "Stainless steel bottle", "An everyday bottle for office, campus and welcome kits.", "steel water bottle"],
    ["sipper-bottle", "Sipper bottle", "A drinking-spout bottle for sports and team programmes.", "sports water aluminium aluminum"],
    ["vacuum-bottle", "Insulated flask or bottle", "A carry bottle for hot or cold drinks; confirm capacity in the quote.", "thermos vacuum"],
    ["handled-tumbler", "Handled tumbler with straw", "A reusable tumbler for desk or travel use.", "straw tumbler"],
    ["travel-mug", "Insulated travel mug", "A lidded take-along mug for commutes and gifts.", "coffee flask"],
    ["ceramic-mug", "Ceramic mug", "A print-ready mug option for photos, teams and gifting.", "tea coffee cup"],
    ["temperature-bottle", "Temperature-display bottle", "An insulated bottle with a temperature-display lid.", "smart bottle flask"],
    ["coasters", "Printed coasters", "Branded desk or table pieces for gifting and events.", "tea coffee drink mat"],
  ],
  "Stationery & desk": [
    ["notebook", "Notebook or diary", "A writing book for workshops, employee kits or events.", "a5 journal notepad"],
    ["pen", "Branded pen", "Pen options for delegate packs, gifts and office kits.", "metal wooden ballpoint"],
    ["spiral-pad", "Spiral notepad set", "A quick-notes format for events or desk use.", "sticky notes spiral pad pen"],
    ["document-folder", "Document folder", "A folder for certificates, onboarding papers or event materials.", "file jute document"],
    ["desk-organizer", "Desk organizer", "A desk accessory for holding stationery or small items.", "organiser stand office"],
    ["mouse-pad", "Mouse pad", "A printable desk mat option for tech and office kits.", "mousepad mouse mat"],
  ],
  "Tech accessories": [
    ["power-bank", "Power bank", "A portable charging gift. Model and capacity are confirmed in the quote.", "battery portable charger"],
    ["wireless-charger", "Wireless charging pad", "A desk charging accessory; device compatibility depends on the model.", "charging station bamboo"],
    ["usb-drive", "USB flash drive", "A compact storage gift; confirm connector and capacity before ordering.", "pendrive usb memory stick"],
    ["laptop-stand", "Laptop stand", "An accessory to raise a laptop at a workstation.", "aluminium aluminum"],
    ["phone-stand", "Phone stand", "A desktop holder for a phone at work or home.", "mobile stand holder"],
    ["phone-grip", "Phone grip", "A compact branded accessory for a phone or case.", "phone pop socket mobile grip"],
    ["earbuds", "Wireless earbuds", "A tech-gift option; model and warranty are confirmed before ordering.", "bluetooth headphones audio"],
  ],
  "Event & print essentials": [
    ["lanyard", "Printed lanyard & ID", "A colour-coded strap with an optional ID holder for events.", "badge name delegate"],
    ["pin-badge", "Pin-back badge", "A small printed badge for volunteers, communities and giveaways.", "button pin"],
    ["stickers", "Custom stickers", "Printed stickers for kit inserts, laptops or packaging.", "decals label"],
    ["certificates", "Printed certificates", "A printed recognition piece for workshops and events.", "certificate award a4 a5"],
    ["cards", "Welcome or thank-you cards", "Add a short printed note to a kit or delivery.", "greeting insert postcard"],
    ["keychain", "Branded keychain", "A small takeaway for kits or event handouts.", "key ring keyring"],
  ],
  "Packaging": [
    ["mailer-box", "Corrugated mailer box", "A structured box for shipping merchandise or kits.", "shipping carton box"],
    ["rigid-gift-box", "Magnetic gift box", "A presentation box with a magnetic closure for curated gifts.", "rigid gift packaging"],
    ["paper-bag", "Printed paper bag", "A carry option for events, retail or gifts.", "paper carry packaging"],
    ["pen-or-usb-box", "Small accessory box", "Compact presentation packaging for a pen, USB drive or similar accessory.", "tin pen box"],
  ],
  "Gift sets & home": [
    ["notebook-pen-set", "Notebook & pen gift set", "A matching stationery pair for client gifts or events.", "stationery diary pen set"],
    ["bottle-stationery-set", "Bottle & stationery gift set", "Pair drinkware with a notebook or pen in a presentation box.", "bottle pen desk gift"],
    ["travel-gift-set", "Travel accessories gift set", "Ask about pairing a luggage tag and passport holder in one box.", "travel wallet luggage gift"],
    ["scented-candle", "Scented candle", "A small home gift for curated hampers; confirm fragrance and packaging.", "home decor candle"],
    ["festive-hamper", "Festive gift hamper", "Build a festive mix of packaged treats, desk goods or branded keepsakes.", "festive dry fruits gourmet hamper"]
  ],
};

export const catalogueEntries: CatalogueEntry[] = [
  ...catalogProducts.map((product) => ({
    id: product.slug,
    name: product.name,
    group: product.category === "Hoodies" || product.category === "Sweatshirts & Jackets" || product.slug === "shorts"
      ? "Hoodies, jackets & bottoms" : "Tops, polos & caps",
    detail: product.description,
    search: [product.category, product.material, product.code, ...product.colors, ...product.sizes].join(" "),
    image: product.image,
    href: `/products/${product.slug}`,
  })),
  ...catalogueGroups.flatMap((group) => (expandedRange[group] || []).map(([id, name, detail, search]) => ({
    id, name, group, detail, search: [search, promotionalExisting[id]?.search].filter(Boolean).join(" "), image: `/media/catalogue/items/${id}.webp`, href: `/catalogue/${id}`, madeToQuote: true,
  }))),
  ...promotionalOptions.map(({ id, name, group, detail, search, image }) => ({
    id, name, group, detail, search, image: `/media/catalogue/promotional/${image}.webp`, href: `/catalogue/${id}`, madeToQuote: true,
  })),
  ...outerwearStyles.map(({ id, name, detail, search, image, href }) => ({
    id, name, detail, search, image, href, group: "Hoodies, jackets & bottoms", madeToQuote: true,
  })),
  ...kits.map((kit) => ({
    id: kit.slug,
    name: kit.name,
    group: "Ready-made kits",
    detail: kit.summary,
    search: [kit.audience, ...kit.items.map((item) => item.name)].join(" "),
    image: kit.coverImage,
    href: `/kits/${kit.slug}`,
  })),
];

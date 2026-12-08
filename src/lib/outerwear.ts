type StyleSpec = readonly [label: string, value: string];

type Style = {
  id: string;
  name: string;
  detail: string;
  use: string;
  ask: string;
  search: string;
  specs: readonly StyleSpec[];
};

const styles = [
  {
    id: "quilted-vest", name: "Sleeveless quilted vest",
    detail: "A zip-front gilet with horizontal quilting and open armholes for easy layering over a shirt or sweatshirt.",
    use: "Choose this cut for crews who need their arms free or want a matching outer layer over an existing uniform.",
    ask: "Share what will be worn underneath and whether you prefer chest-only branding. Check armhole room and allow for the layer under it when approving the size chart.",
    search: "sleeveless jacket bodywarmer gilet quilted vest uniform navy bulk",
    specs: [["Shown colour", "Dark navy"], ["Front", "Full zip, stand collar"], ["Construction", "Sleeveless, horizontal quilted panels"], ["Branding to discuss", "Small chest logo; confirm method on the quoted shell"]],
  },
  {
    id: "quilted-puffer", name: "Quilted corporate puffer jacket",
    detail: "A full-sleeve black puffer with horizontal quilting, a raised collar and a front zip.",
    use: "Consider this silhouette for winter staff uniforms or an employee gift when the brief calls for a visibly padded outer layer.",
    ask: "Tell us what staff will layer underneath. Confirm fill, lining and the logo application before approval; stitching location can affect how a logo sits on a quilted panel.",
    search: "corporate winter padded insulated puffer baffle executive jacket black custom bulk",
    specs: [["Shown colour", "Black"], ["Front", "Full zip, stand collar"], ["Construction", "Full sleeves with horizontal quilted panels"], ["Branding to discuss", "Chest placement between quilt lines"]],
  },
  {
    id: "plush-lined-jacket", name: "Plush-lined corporate zip jacket",
    detail: "A smooth stand-collar jacket with an exposed plush lining in the reference, plus ribbed cuffs and hem.",
    use: "Choose this look when the team wants a clean outer shell with a soft-feeling interior rather than exposed puffer panels.",
    ask: "Specify whether you need lining through the sleeves as well as the body. Ask to confirm the lining material, final weight and whether a large back logo is practical.",
    search: "fleece lining plush lined winter corporate jacket full zip ribbed embroidered",
    specs: [["Shown colour", "Charcoal navy"], ["Front", "Full zip, stand collar"], ["Interior", "Plush lining shown; material and coverage to confirm"], ["Edges", "Ribbed cuffs and hem"]],
  },
  {
    id: "rib-hem-shell-jacket", name: "Rib-hem corporate bomber jacket",
    detail: "A smooth navy shell with a fitted ribbed hem, matching cuffs and angled zip pockets.",
    use: "Consider this cut when you want a bomber-style uniform with a defined waist and a zip pocket at each side.",
    ask: "Tell us whether the jacket will be worn over a polo or thicker layers. Confirm shell fabric, fit and logo placement before production.",
    search: "navy bomber corporate shell jacket zipper pocket rib knit workwear custom",
    specs: [["Shown colour", "Navy"], ["Front", "Full zip, short stand collar"], ["Pockets", "Two angled zip pockets"], ["Edges", "Ribbed cuffs and waistband"]],
  },
  {
    id: "zip-pocket-windcheater", name: "Zip-pocket windcheater jacket",
    detail: "A smooth stand-collar shell with zip pockets and a gathered hem, shown in navy and charcoal references.",
    use: "Choose this cut for a simple shell on event crews or field teams when you do not need the look of padding.",
    ask: "If the jacket must meet a wind or rain performance requirement, include it in the brief. The reference alone does not establish water resistance or waterproofing.",
    search: "custom windcheater windbreaker field team event crew dark navy charcoal bulk",
    specs: [["Reference colours", "Navy and charcoal; confirm availability"], ["Front", "Full zip, stand collar"], ["Pockets", "Two lower zip pockets"], ["Edges", "Gathered cuffs and hem shown"]],
  },
  {
    id: "fold-collar-zip-jacket", name: "Fold-collar zip jacket",
    detail: "A charcoal-heather zip layer with a turned-down collar and ribbed cuffs, for a softer look than a smooth-shell jacket.",
    use: "Useful when an office or front-of-house uniform calls for a folded collar rather than a sporty raised neck.",
    ask: "Ask to confirm the fabric construction, weight and stretch. If the logo includes small lettering, compare a stitchout against the visible texture of the selected fabric.",
    search: "charcoal heather knit collar office staff sweatshirt jacket full zip custom",
    specs: [["Shown colour", "Charcoal heather"], ["Front", "Full zip and turned-down collar"], ["Pockets", "Two lower hand pockets"], ["Edges", "Ribbed cuffs and hem"]],
  },
  {
    id: "stand-collar-zip-jacket", name: "Minimal stand-collar zip jacket",
    detail: "A plain black full-zip layer with a short stand collar and a clean, undecorated front.",
    use: "Good to compare for a restrained office uniform or staff welcome gift where a small logo should be the only visible branding.",
    ask: "Confirm fabric and fit before ordering. Decide whether the preferred brief is a tonal chest logo or a contrasting one, and ask which decoration method the selected fabric supports.",
    search: "black plain stand neck office uniform corporate zip jacket minimalist bulk",
    specs: [["Shown colour", "Black"], ["Front", "Full zip, short stand collar"], ["Pockets", "Two understated lower pockets shown"], ["Branding to discuss", "Small chest logo, tonal or contrast"]],
  },
] satisfies Style[];

export const corporateJacketsPath = "/bulk-corporate-jackets";
export const jacketGuidePath = "/guides/choose-bulk-corporate-jackets";

export const outerwearStyles = styles.map((style) => ({
  ...style,
  image: `/media/outerwear/${style.id}-alternate.webp`,
  secondImage: `/media/outerwear/${style.id}.webp`,
  href: `/catalogue/${style.id}`,
}));

export function getOuterwearStyle(slug: string) {
  return outerwearStyles.find(({ id }) => id === slug);
}

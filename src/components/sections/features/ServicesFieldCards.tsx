import StackingCards3D, { type StackItem } from "@/components/showcase/StackingCards3D";

export type ServiceItem = StackItem;

type ServicesFieldCardsProps = {
  tag?: string;
  title?: string;
  items?: ServiceItem[];
  className?: string;
};

const defaultItems: ServiceItem[] = [
  {
    label: "CRE Investors & Developers",
    title: "CRE Bridge & Acquisition Loans",
    imageSrc: "https://img.b2bpic.net/free-photo/scene-construction-site-with-equipment_23-2151317287.jpg",
    imageAlt: "Scene of construction site with equipment",
    description: "Flexible short-term bridge debt and acquisition loans for value-add commercial properties, portfolio repositioning, and rapid transaction execution.",
  },
  {
    label: "Business Owners",
    title: "Corporate Debt & Growth Capital",
    imageSrc: "https://img.b2bpic.net/free-photo/group-male-architect-preparing-blueprint-office_23-2147839869.jpg",
    imageAlt: "Group of male architect preparing blueprint in office",
    description: "Senior term loans, working capital facilities, asset-based lending, and recapitalizations to fund middle-market business expansion and equipment.",
  },
  {
    label: "CRE Developers",
    title: "Ground-Up Construction Debt Facilities",
    imageSrc: "https://img.b2bpic.net/free-photo/empty-building_1127-2049.jpg",
    imageAlt: "Empty building",
    description: "Structured debt facilities with flexible draw schedules and interest-only periods for ground-up commercial, industrial, and multi-family developments.",
  },
  {
    label: "Business Owners",
    title: "Owner-Occupied Real Estate Financing",
    imageSrc: "https://img.b2bpic.net/free-photo/black-smooth-textured-background_53876-98437.jpg",
    imageAlt: "Black smooth textured background",
    description: "Long-term fixed-rate financing for operating business owners purchasing, constructing, or refinancing their own commercial facilities.",
  },
  {
    label: "CRE Investors & Developers",
    title: "Mezzanine Debt & Preferred Equity",
    imageSrc: "https://img.b2bpic.net/free-photo/corporate-businessmen-shaking-hands_53876-31495.jpg",
    imageAlt: "Corporate businessmen shaking hands",
    description: "Subordinated debt and gap equity to stretch overall leverage, reduce equity requirements, and complete complex capital stacks.",
  },
  {
    label: "Business & Real Estate",
    title: "Permanent Debt & Portfolio Refinancing",
    imageSrc: "https://img.b2bpic.net/free-photo/outdoors-blue-new-downtown-building_1112-963.jpg",
    imageAlt: "outdoors blue new downtown building",
    description: "Long-term, low-cost debt refinancing to optimize debt service, lock in favorable interest rates, and unlock liquidity for operating companies and real estate portfolios.",
  },
];

const ServicesFieldCards = ({
  tag = "Debt Capital Solutions",
  title = "Comprehensive Debt Placement for Business Growth & Real Estate",
  items = defaultItems,
  className,
}: ServicesFieldCardsProps) => {
  return (
    <StackingCards3D
      tag={tag}
      title={title}
      items={items && items.length > 0 ? items : defaultItems}
      className={className}
    />
  );
};

export default ServicesFieldCards;

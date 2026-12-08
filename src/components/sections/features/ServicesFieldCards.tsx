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
    imageSrc: "https://img.b2bpic.net/free-photo/bottom-view-modern-buildings_1112-805.jpg",
    imageAlt: "Bottom view of modern buildings",
    description: "Flexible short-term bridge debt and acquisition loans for value-add commercial properties, portfolio repositioning, and rapid transaction execution.",
  },
  {
    label: "Business Owners",
    title: "Corporate Debt & Growth Capital",
    imageSrc: "https://img.b2bpic.net/free-photo/executives-reflected-tablet_1098-3614.jpg",
    imageAlt: "Executives reflected on the tablet",
    description: "Senior term loans, working capital facilities, asset-based lending, and recapitalizations to fund middle-market business expansion and equipment.",
  },
  {
    label: "CRE Developers",
    title: "Ground-Up Construction Debt Facilities",
    imageSrc: "https://img.b2bpic.net/free-photo/park-lujiazui-financial-centre_1127-3321.jpg",
    imageAlt: "park in lujiazui financial centre",
    description: "Structured debt facilities with flexible draw schedules and interest-only periods for ground-up commercial, industrial, and multi-family developments.",
  },
  {
    label: "Business Owners",
    title: "Owner-Occupied Real Estate Financing",
    imageSrc: "https://img.b2bpic.net/free-photo/photo-metal-texture-pattern_58702-13631.jpg",
    imageAlt: "Photo of metal texture pattern",
    description: "Long-term fixed-rate financing for operating business owners purchasing, constructing, or refinancing their own commercial facilities.",
  },
  {
    label: "CRE Investors & Developers",
    title: "Mezzanine Debt & Preferred Equity",
    imageSrc: "https://img.b2bpic.net/free-photo/beautiful-exterior-building-architecture-with-window-pattern_74190-7349.jpg",
    imageAlt: "Beautiful exterior building and architecture with window pattern",
    description: "Subordinated debt and gap equity to stretch overall leverage, reduce equity requirements, and complete complex capital stacks.",
  },
  {
    label: "Business & Real Estate",
    title: "Permanent Debt & Portfolio Refinancing",
    imageSrc: "https://img.b2bpic.net/free-photo/montreal-river-dusk-with-city-lights-urban-buildings_649448-4602.jpg",
    imageAlt: "Montreal over river at dusk with city lights and urban buildings",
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

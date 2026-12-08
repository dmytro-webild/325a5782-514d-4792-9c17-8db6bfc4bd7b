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
    imageSrc: "https://img.b2bpic.net/free-photo/skyscrapers-from-low-angle-view_1359-159.jpg",
    imageAlt: "Skyscrapers from a low angle view",
    description: "Flexible short-term bridge debt and acquisition loans for value-add commercial properties, portfolio repositioning, and rapid transaction execution.",
  },
  {
    label: "Business Owners",
    title: "Corporate Debt & Growth Capital",
    imageSrc: "https://img.b2bpic.net/free-photo/close-up-businessman-working-with-his-tablet_1134-588.jpg",
    imageAlt: "Close-up of businessman working with his tablet",
    description: "Senior term loans, working capital facilities, asset-based lending, and recapitalizations to fund middle-market business expansion and equipment.",
  },
  {
    label: "CRE Developers",
    title: "Ground-Up Construction Debt Facilities",
    imageSrc: "https://img.b2bpic.net/free-photo/beautiful-city_1127-3352.jpg",
    imageAlt: "Beautiful city",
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
    imageSrc: "https://img.b2bpic.net/free-photo/detail-shot-patterned-wall_1359-993.jpg",
    imageAlt: "Detail shot of patterned wall",
    description: "Subordinated debt and gap equity to stretch overall leverage, reduce equity requirements, and complete complex capital stacks.",
  },
  {
    label: "Business & Real Estate",
    title: "Permanent Debt & Portfolio Refinancing",
    imageSrc: "https://img.b2bpic.net/free-photo/new-york-city-manhattan-skyline_649448-465.jpg",
    imageAlt: "NEW YORK CITY MANHATTAN SKYLINE",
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

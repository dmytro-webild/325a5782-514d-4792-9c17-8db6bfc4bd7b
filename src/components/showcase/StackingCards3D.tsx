import { useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Media from "@/components/kit/Media";
import CornerTicks from "@/components/kit/CornerTicks";
import { useKitMotion } from "@/components/kit/kitMotion";
import "./stackingCards3d.css";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type StackItem = {
  label?: string;
  title: string;
  description?: string;
  imageSrc: string;
  imageAlt?: string;
  linkHref?: string;
  linkText?: string;
};

export type Action = {
  text: string;
  href: string;
};

export type StackingCards3DProps = {
  tag?: string;
  title?: string;
  items?: StackItem[];
  primaryButton?: Action;
  secondaryButton?: Action;
  layout?: "split" | "media";
  ariaLabel?: string;
  className?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

type CardProps = {
  item: StackItem;
  index: number;
  total: number;
  layout: "split" | "media";
  progress: MotionValue<number>;
  scrubbed: boolean;
};

const defaultItems: StackItem[] = [
  {
    label: "CRE Investors & Developers",
    title: "CRE Bridge & Acquisition Loans",
    imageSrc: "https://img.b2bpic.net/free-photo/skyscrapers-from-low-angle-view_1359-998.jpg",
    imageAlt: "Skyscrapers from a low angle view",
    description: "Flexible short-term bridge debt and acquisition loans for value-add commercial properties, portfolio repositioning, and rapid transaction execution.",
  },
  {
    label: "Business Owners",
    title: "Corporate Debt & Growth Capital",
    imageSrc: "https://img.b2bpic.net/free-photo/server-room-data-scientists-using-mockup-tablet-conducting-security-audits_482257-120974.jpg",
    imageAlt: "Server room data scientists using mockup tablet conducting security audits",
    description: "Senior term loans, working capital facilities, asset-based lending, and recapitalizations to fund middle-market business expansion and equipment.",
  },
  {
    label: "CRE Developers",
    title: "Ground-Up Construction Debt Facilities",
    imageSrc: "https://img.b2bpic.net/free-photo/corporate-woman-suit-standing-with-confidence-beige-suit-with-working-documents-outdoors_1258-194029.jpg",
    imageAlt: "Corporate woman in suit standing with confidence in beige suit with working documents outdoors",
    description: "Structured debt facilities with flexible draw schedules and interest-only periods for ground-up commercial, industrial, and multi-family developments.",
  },
  {
    label: "Business Owners",
    title: "Owner-Occupied Real Estate Financing",
    imageSrc: "https://img.b2bpic.net/free-photo/metal-texture-with-plates_1048-5265.jpg",
    imageAlt: "Metal texture with plates",
    description: "Long-term fixed-rate financing for operating business owners purchasing, constructing, or refinancing their own commercial facilities.",
  },
  {
    label: "CRE Investors & Developers",
    title: "Mezzanine Debt & Preferred Equity",
    imageSrc: "https://img.b2bpic.net/free-photo/modern-business-buildings_1127-2858.jpg",
    imageAlt: "modern business buildings",
    description: "Subordinated debt and gap equity to stretch overall leverage, reduce equity requirements, and complete complex capital stacks.",
  },
  {
    label: "Business & Real Estate",
    title: "Permanent Debt & Portfolio Refinancing",
    imageSrc: "https://img.b2bpic.net/free-photo/hudson-river-dusk-new-york-city_649448-5051.jpg",
    imageAlt: "HUDSON RIVER AT DUSK NEW YORK CITY",
    description: "Long-term, low-cost debt refinancing to optimize debt service, lock in favorable interest rates, and unlock liquidity for operating companies and real estate portfolios.",
  },
];

const Card = ({ item, index, total, layout, progress, scrubbed }: CardProps) => {
  const last = index === total - 1;
  const span = Math.max(total - 1, 1);
  const t = useTransform(progress, [index / span, (index + 0.9) / span], [0, 1], { clamp: true });
  const transform = useTransform(t, (v) => `perspective(60em) rotateX(${25 * v}deg) scale(${1 - 0.15 * v})`);
  const filter = useTransform(t, (v) => `brightness(${1 - 0.55 * v})`);
  const counter = `${pad(index + 1)} / ${pad(total)}`;

  return (
    <motion.div
      data-stack-away={last ? undefined : ""}
      style={
        {
          "--stack-i": index + 1,
          ...(scrubbed && !last ? { transform, filter } : {}),
        } as CSSProperties
      }
      className={cn(
        "sticky top-[var(--stack-top)] h-[calc(var(--stack-row)-2*var(--stack-top))] origin-bottom overflow-hidden rounded-[var(--radius-card)] will-change-transform border border-border/60 bg-[color-mix(in_oklab,var(--card),var(--deep)_40%)] text-card-foreground shadow-2xl backdrop-blur-sm"
      )}
    >
      <div className="relative flex h-full flex-col justify-between p-4 sm:p-6 lg:p-[clamp(1.5rem,2.5vw,2.5rem)]">
        <CornerTicks />
        {layout === "split" ? (
          <div className="flex flex-col justify-between h-full flex-1 gap-3 sm:gap-4 md:grid md:grid-cols-[1.1fr_1fr] md:gap-[clamp(1.25rem,2vw,2.5rem)]">
            <div className="flex flex-col justify-between gap-3 sm:gap-4 py-0 sm:py-1">
              <div className="flex flex-col gap-2.5 sm:gap-4">
                <div className="flex items-center justify-between gap-3">
                  {item.label && (
                    <span className="rounded-[var(--radius)] bg-accent px-2 py-1 font-mono text-[0.7rem] sm:text-[length:var(--text-label)] uppercase leading-none text-accent-foreground font-semibold">
                      {item.label}
                    </span>
                  )}
                  <span className="font-mono text-[0.75rem] sm:text-[length:var(--text-label)] text-muted-foreground ml-auto">
                    {counter}
                  </span>
                </div>
                <h3 className="text-balance text-xl sm:text-2xl md:text-[length:var(--text-h2)] leading-[1.1] md:leading-[1.05] tracking-[-0.02em] md:tracking-[-0.03em] text-foreground font-normal">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="max-w-[32em] text-pretty text-xs sm:text-sm md:text-[length:var(--text-body)] leading-relaxed text-muted-foreground line-clamp-3 sm:line-clamp-none">
                    {item.description}
                  </p>
                )}
              </div>

              <div className="pt-1 sm:pt-2">
                <a href={item.linkHref ?? "#contact"} className="btn-secondary">
                  <span className="btn-label">{item.linkText ?? "Request Financing Terms"}</span>
                </a>
              </div>
            </div>

            <div className="relative h-36 sm:h-52 md:h-full w-full min-h-[120px] sm:min-h-[180px] md:min-h-0 flex-1 overflow-hidden rounded-[var(--radius-image)] border border-border/50 shrink-0 md:shrink">
              <Media
                src={item.imageSrc}
                alt={item.imageAlt ?? item.title}
                loading={index < 2 ? "eager" : "lazy"}
                decoding="async"
                draggable={false}
                className="absolute inset-0 size-full object-cover"
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
            </div>
          </div>
        ) : (
          <div className="relative h-full overflow-hidden rounded-[var(--radius-image)]">
            <Media
              src={item.imageSrc}
              alt={item.imageAlt ?? item.title}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="absolute inset-0 size-full object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/25 to-black/80" />
            <div className="relative flex h-full flex-col justify-between p-4 sm:p-6 lg:p-[clamp(1.5rem,3vw,2.5rem)] text-white">
              <div className="flex items-center justify-between gap-4">
                {item.label && (
                  <span className="rounded-[var(--radius)] bg-accent px-2 py-1 font-mono text-[0.7rem] sm:text-[length:var(--text-label)] uppercase leading-none text-accent-foreground font-semibold">
                    {item.label}
                  </span>
                )}
                <span className="font-mono text-[0.75rem] sm:text-[length:var(--text-label)] rounded-full bg-black/40 px-3 py-1 backdrop-blur-sm">
                  {counter}
                </span>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="max-w-[18em] text-balance text-xl sm:text-2xl md:text-[length:var(--text-h2)] leading-[1.1] md:leading-[1.05] tracking-[-0.02em] md:tracking-[-0.03em] text-white">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="max-w-[30em] text-pretty text-xs sm:text-sm md:text-[length:var(--text-body)] text-white/80 line-clamp-3 sm:line-clamp-none">
                    {item.description}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const StackingCards3D = ({
  tag = "Debt Capital Solutions",
  title = "Comprehensive Debt Placement for Business Growth & Real Estate",
  items = defaultItems,
  primaryButton,
  secondaryButton,
  layout = "split",
  ariaLabel,
  className,
}: StackingCards3DProps) => {
  const stackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const [native] = useState(() => typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()"));
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start 0.15", "end 0.85"] });
  const scrubbed = !native && !reduce;
  const cardItems = items && items.length > 0 ? items : defaultItems;
  const hasHeader = Boolean(tag || title || primaryButton || secondaryButton);

  const words = title ? title.split(/\s+/).filter(Boolean) : [];

  return (
    <section
      aria-label={ariaLabel ?? title ?? "Commercial Debt Services"}
      className={cn("stacking-cards-3d relative z-[1] w-full bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        {hasHeader && (
          <motion.div
            initial={reduce ? "show" : "hide"}
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            className="mb-[clamp(2rem,4vw,3.5rem)] flex flex-col items-start gap-5"
          >
            {tag && (
              <motion.div
                variants={{ hide: { clipPath: "inset(0 100% 0 0)" }, show: { clipPath: "inset(0 0% 0 0)" } }}
                transition={{ duration: 0.4, ease: kit.ease }}
                className="rounded-[var(--radius)] bg-accent px-1.5 py-1"
              >
                <p className="whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-none text-accent-foreground font-semibold">
                  {tag}
                </p>
              </motion.div>
            )}

            <div className="flex w-full flex-col gap-4 md:flex-row md:items-end md:justify-between">
              {title && (
                <h2 className="max-w-[15em] text-[length:var(--text-h1)] [overflow-wrap:anywhere]">
                  <p className="sr-only">{title}</p>
                  <div aria-hidden="true">
                    {words.map((word, index) => (
                      <div key={index} className="-mb-[0.15em] mr-[0.24em] inline-flex overflow-hidden pb-[0.15em] last:mr-0">
                        <motion.div
                          variants={{ hide: { y: "110%" }, show: { y: "0%" } }}
                          transition={{ duration: kit.slow, ease: kit.ease, delay: 0.2 + index * 0.03 }}
                        >
                          {word}
                        </motion.div>
                      </div>
                    ))}
                  </div>
                </h2>
              )}

              {(primaryButton || secondaryButton) && (
                <div className="flex flex-wrap gap-3 shrink-0">
                  {primaryButton && (
                    <a href={primaryButton.href} className="btn-primary">
                      <span className="btn-label">{primaryButton.text}</span>
                    </a>
                  )}
                  {secondaryButton && (
                    <a href={secondaryButton.href} className="btn-secondary">
                      <span className="btn-label">{secondaryButton.text}</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}

        <div
          ref={stackRef}
          style={
            {
              "--stack-row": "clamp(34rem, 88svh, 92svh)",
              "--stack-top": "clamp(3.5rem, 7svh, 12svh)",
              gridTemplateRows: `repeat(${Math.max(cardItems.length - 1, 0)}, var(--stack-row)) calc(var(--stack-row) - 2 * var(--stack-top))`,
            } as CSSProperties
          }
          className="grid w-full [view-timeline-name:--stacking-cards-3d]"
        >
          {cardItems.map((item, index) => (
            <Card
              key={`${index}-${item.title}`}
              item={item}
              index={index}
              total={cardItems.length}
              layout={layout}
              progress={scrollYProgress}
              scrubbed={scrubbed}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StackingCards3D;

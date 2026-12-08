import HeroParticleIsland from "@/components/sections/hero/HeroParticleIsland";
import AboutParticleMast from "@/components/sections/about/AboutParticleMast";
import ServicesFieldCards from "@/components/sections/features/ServicesFieldCards";
import ProcessGrowSteps from "@/components/sections/features/ProcessGrowSteps";
import TestimonialCaseSlider from "@/components/sections/testimonial/TestimonialCaseSlider";
import FaqNumberedRows from "@/components/sections/faq/FaqNumberedRows";
import ContactTickForm from "@/components/sections/contact/ContactTickForm";
import LoaderSignalDot from "@/components/loaders/LoaderSignalDot";

export default function HomePage() {
  return (
    <>
      <LoaderSignalDot
        readout="$5B+ Debt Placed"
        brand="Occident Capital Advisors"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroParticleIsland" data-webild-section-id="HeroParticleIsland-1" data-section="hero" data-scene>
        <HeroParticleIsland
          title="Tailored Debt Solutions for Business Owners & CRE Developers"
          description="Occident Capital Advisors structures custom senior debt, bridge loans, construction financing, and corporate growth capital for middle-market business owners and commercial real estate sponsors."
          primaryButton={{
            text: "Explore Debt Solutions",
            href: "#services"
          }}
          scrollHint="Scroll to explore"
          introDelay={1.4}
        />
      </div>

      <div id="about" data-webild-section="AboutParticleMast" data-webild-section-id="AboutParticleMast-1" data-section="about">
        <AboutParticleMast
          label="Institutional Advisory"
          title="Underwriting Precision Meets Strategic Debt Placement"
          items={[
            {
              title: "Custom senior debt, asset-backed loans & recapitalizations for middle-market business owners"
            },
            {
              title: "Ground-up construction loans & bridge facilities for commercial real estate developers"
            },
            {
              title: "Direct access to executives at institutional bank and non-bank capital partners nationwide"
            },
            {
              title: "Lender-grade financial modeling and disciplined underwriting ensuring rapid closing execution"
            }
          ]}
          scanLabel="Underwriting"
          scanMeta="LTV / LTC"
          meterValue={75.0}
          meterUnit="%"
          readout={{
            label: "Total Commercial Debt Executed",
            value: 1,
            suffix: "B+"
          }}
        />
      </div>

      <div id="services" data-webild-section="ServicesFieldCards" data-webild-section-id="ServicesFieldCards-1" data-section="services">
        <ServicesFieldCards
          tag="Debt Capital Solutions"
          title="Comprehensive Debt Placement for Business Growth & Real Estate"
          items={[
            {
              label: "CRE Investors & Developers",
              title: "CRE Bridge & Acquisition Loans",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-architecture-office-building-skyscraper-with-window-glass-pattern_74190-7342.jpg",
              imageAlt: "Beautiful architecture office building skyscraper with window glass pattern",
              description: "Flexible short-term bridge debt and acquisition loans for value-add commercial properties, portfolio repositioning, and rapid transaction execution."
            },
            {
              label: "Business Owners",
              title: "Corporate Debt & Growth Capital",
              imageSrc: "https://img.b2bpic.net/free-photo/two-women-professional-architects-holding-blueprints-colleagues-holding-laptop-looking-construction-plans-group-focused-architectural-engineers-analyzing-white-foam-scale-model_482257-30252.jpg",
              imageAlt: "Two women professional architects holding blueprints next to colleagues holding laptop looking at construction plans. Gr",
              description: "Senior term loans, working capital facilities, asset-based lending, and recapitalizations to fund middle-market business expansion and equipment."
            },
            {
              label: "CRE Developers",
              title: "Ground-Up Construction Debt Facilities",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-tokyo-street-background_23-2149394918.jpg",
              imageAlt: "Modern tokyo street background",
              description: "Structured debt facilities with flexible draw schedules and interest-only periods for ground-up commercial, industrial, and multi-family developments."
            },
            {
              label: "Business Owners",
              title: "Owner-Occupied Real Estate Financing",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-white-wooden-building-clear-blue-sky_181624-6300.jpg",
              imageAlt: "Beautiful white wooden building under the clear blue sky",
              description: "Long-term fixed-rate financing for operating business owners purchasing, constructing, or refinancing their own commercial facilities."
            },
            {
              label: "CRE Investors & Developers",
              title: "Mezzanine Debt & Preferred Equity",
              imageSrc: "https://img.b2bpic.net/free-photo/group-business-people-huddled-around-table-working_329181-17080.jpg",
              imageAlt: "Group of business people huddled around table working",
              description: "Subordinated debt and gap equity to stretch overall leverage, reduce equity requirements, and complete complex capital stacks."
            },
            {
              label: "Business & Real Estate",
              title: "Permanent Debt & Portfolio Refinancing",
              imageSrc: "https://img.b2bpic.net/free-photo/new-york-cityscape-with-copy-space_23-2148287817.jpg",
              imageAlt: "New york cityscape with copy-space",
              description: "Long-term, low-cost debt refinancing to optimize debt service, lock in favorable interest rates, and unlock liquidity for operating companies and real estate portfolios."
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessGrowSteps" data-webild-section-id="ProcessGrowSteps-1" data-section="process">
        <ProcessGrowSteps
          title="Disciplined Execution for Business Leaders & Real Estate Sponsors"
          items={[
            {
              title: "48-Hour Initial Underwriting: Comprehensive analysis of corporate cash flow or commercial property financials within two business days."
            },
            {
              title: "Tailored Debt Structuring: Aligning amortization, interest-only periods, and loan covenants with sponsor hold strategies and corporate growth plans."
            },
            {
              title: "Institutional Lender Access: Direct syndication and debt placement across our network of banks, private fund, and agency capital sources."
            },
            {
              title: "Accelerated Closing Management: Dedicated execution management achieving a 30 to 45-day average timeline from term sheet to final settlement."
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialCaseSlider" data-webild-section-id="TestimonialCaseSlider-1" data-section="testimonial">
        <TestimonialCaseSlider
          tag="Track Record & Impact"
          title="Trusted by Middle-Market Business Owners & Commercial Real Estate Sponsors"
          items={[
            {
              quote: "Occident Capital Advisors structured a $42M construction debt facility for our multi-family development in Miami. Their underwriting precision and lender access were exceptional.",
              name: "Marcus Vance",
              role: "Managing Principal, Apex Urban Development",
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-happy-middle-aged-business-leader_1262-4823.jpg",
              imageAlt: "Closeup of Happy Middle-aged Business Leader"
            },
            {
              quote: "As an expanding logistics operating business, we needed $18M in growth debt and working capital. Occident secured flexible terms that preserved our equity and accelerated our roadmap.",
              name: "Elena Rostova",
              role: "CEO, Nexa Logistics & Distribution",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-smiling-young-businesswoman-standing-workplace-office_23-2148029238.jpg",
              imageAlt: "Portrait of a smiling young businesswoman standing at workplace in the office"
            },
            {
              quote: "When we required urgent bridge financing to complete a time-sensitive 1031 exchange acquisition, Occident delivered competitive terms and closed the loan in 22 days.",
              name: "David Sterling",
              role: "Founder, Sterling Commercial Realty",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-businessman-using-touchpad-while-relaxing-staircase-looking-camera_637285-10976.jpg",
              imageAlt: "Happy businessman using touchpad while relaxing on staircase and looking at camera"
            },
            {
              quote: "Occident structured owner-occupied commercial debt for our manufacturing facility purchase, reducing our annual debt service by 180 bps while securing long-term fixed financing.",
              name: "Sarah Jenkins",
              role: "CFO, Summit Precision Manufacturing",
              imageSrc: "https://img.b2bpic.net/free-photo/office-teamwork-session_482257-120255.jpg",
              imageAlt: "Office teamwork session"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqNumberedRows" data-webild-section-id="FaqNumberedRows-1" data-section="faq">
        <FaqNumberedRows
          tag="Advisory FAQ"
          title="Direct Answers on Commercial Debt Placement"
          items={[
            {
              title: "Who does Occident Capital Advisors serve?",
              description: "We specialize in tailored debt placement for middle-market business owners seeking corporate growth capital, working capital lines, asset-based debt, or owner-occupied real estate loans, as well as commercial real estate investors and developers requiring bridge, construction, mezzanine, or permanent debt."
            },
            {
              title: "What loan sizes and deal structures do you handle?",
              description: "We typically handle commercial debt transactions ranging from $1M to $250M+, structuring senior term debt, bridge financing, ground-up construction loans, mezzanine debt, preferred equity, and equipment/asset-backed facilities."
            },
            {
              title: "What property types and corporate business sectors qualify?",
              description: "For real estate sponsors: multi-family, industrial/logistics, retail, office, hospitality, and mixed-use commercial properties. For business owners: manufacturing, logistics, healthcare, technology, professional services, and commercial operating businesses."
            },
            {
              title: "How quickly can Occident provide a debt proposal or term sheet?",
              description: "Our underwriting team delivers an initial financial assessment and preliminary terms within 48 hours of receiving your property executive summary or corporate financial statements."
            },
            {
              title: "What is the average timeline from term sheet acceptance to loan closing?",
              description: "We average a 30 to 45-day closing timeframe. For time-sensitive acquisitions or bridge requirements, expedited execution under 21 days can be arranged."
            },
            {
              title: "How does Occident Capital Advisors differ from traditional commercial brokers?",
              description: "We operate as institutional advisory partners, utilizing lender-grade underwriting models and direct relationships with bank, private debt fund, agency, and insurance lenders nationwide to secure optimal rate structures and flexible covenants."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactTickForm" data-webild-section-id="ContactTickForm-1" data-section="contact">
        <ContactTickForm
          title="Discuss Your Debt Capital Requirements"
          submitText="Submit Debt Placement Request"
          successText="Thank you. Our senior debt advisors will review your submission and contact you within one business day."
          readout="500 Park Ave, New York, NY"
          sendingText="Submitting..."
          errorText="Unable to send request. Please try again."
          labels={{
            name: "Full Name",
            email: "Work Email",
            company: "Company or Sponsor Name",
            message: "Describe Capital Request (Debt Amount, Property or Business Type, Target Close Date)"
          }}
        />
      </div>
    </>
  );
}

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
        readout="$5B+ Volume"
        brand="Occident Capital Advisors"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroParticleIsland" data-webild-section-id="HeroParticleIsland-1" data-section="hero" data-scene>
        <HeroParticleIsland
          title="Precision debt and equity for commercial assets"
          description="We structure and place debt across complex commercial assets, aligning capital structure with sponsor strategy."
          primaryButton={{
            text: "Explore financing",
            href: "#services"
          }}
          readoutValue={5.2}
          readoutUnit="$B+"
          readoutCaption="Capital placed across commercial real estate"
          scrollHint="Scroll to explore"
          introDelay={1.4}
        />
      </div>

      <div id="about" data-webild-section="AboutParticleMast" data-webild-section-id="AboutParticleMast-1" data-section="about">
        <AboutParticleMast
          label="Institutional Rigor"
          title="Underwriting Precision Meets Institutional Access"
          items={[
            {
              title: "Lender-grade financial modeling for complex commercial real estate"
            },
            {
              title: "Direct relationships with senior institutional lenders nationwide"
            },
            {
              title: "Custom debt and equity placements for capital growth"
            },
            {
              title: "Disciplined risk analysis ensuring optimal execution speed"
            }
          ]}
          scanLabel="Underwriting"
          scanMeta="Debt Yield"
          meterValue={8.5}
          meterUnit="%"
          readout={{
            label: "Total volume executed",
            value: 5,
            suffix: "B+"
          }}
        />
      </div>

      <div id="services" data-webild-section="ServicesFieldCards" data-webild-section-id="ServicesFieldCards-1" data-section="services">
        <ServicesFieldCards
          tag="Capital Stack"
          title="Structured Capital Across Lifecycle"
          items={[
            {
              label: "Bridge Debt",
              title: "Bridge Financing Facilities",
              imageSrc: "https://img.b2bpic.net/free-photo/empty-brooklyn-bridge-lockdown_181624-38436.jpg",
              imageAlt: "Empty Brooklyn Bridge during the lockdown",
              description: "Short-term capital for value-add acquisitions and asset repositioning."
            },
            {
              label: "Subordinated Debt",
              title: "Mezzanine & Preferred Equity",
              imageSrc: "https://img.b2bpic.net/free-photo/office-building_1127-2836.jpg",
              imageAlt: "Office building",
              description: "Subordinated capital to optimize loan-to-cost and stretch overall leverage."
            },
            {
              label: "Development Capital",
              title: "Construction Financing",
              imageSrc: "https://img.b2bpic.net/free-photo/blurred-traffic-light-trails-road_1359-1095.jpg",
              imageAlt: "blurred traffic light trails on road",
              description: "Structured debt facilities for ground-up commercial and residential developments."
            },
            {
              label: "Portfolio Debt",
              title: "Permanent Debt & Refinancing",
              imageSrc: "https://img.b2bpic.net/free-photo/stock-data-office-computer-screen_482257-119275.jpg",
              imageAlt: "Stock data on office computer screen",
              description: "Long-term fixed-rate debt placement for stabilized commercial portfolios."
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessGrowSteps" data-webild-section-id="ProcessGrowSteps-1" data-section="process">
        <ProcessGrowSteps
          title="Proven execution metrics"
          items={[
            {
              title: "Over $5B+ in total commercial capital successfully placed"
            },
            {
              title: "Average closing timeline of 35 days from term sheet"
            },
            {
              title: "92% client retention rate among institutional sponsors"
            },
            {
              title: "Direct access to over 150 institutional capital partners"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialCaseSlider" data-webild-section-id="TestimonialCaseSlider-1" data-section="testimonial">
        <TestimonialCaseSlider
          tag="Client Impact"
          title="Institutional sponsors rely on our debt placement precision and seamless capital execution."
          items={[
            {
              quote: "Occident Capital Advisors navigated our complex capital stack seamlessly, delivering structured bridge debt quickly.",
              name: "Daniel Morales",
              role: "Managing Partner, Crestview Capital",
              imageSrc: "https://img.b2bpic.net/free-photo/city-night-with-architecture-vibrant-lights_23-2149836928.jpg",
              imageAlt: "City at night with architecture and vibrant lights"
            },
            {
              quote: "Their team secured competitive construction debt for our high-rise residential project ahead of schedule.",
              name: "Lauren Reid",
              role: "Principal, Pinnacle Urban Real Estate",
              imageSrc: "https://img.b2bpic.net/free-photo/view-luxurious-hotel-interior-space_23-2150683469.jpg",
              imageAlt: "View of luxurious hotel interior space"
            },
            {
              quote: "Occident structured a flexible mezzanine financing solution that preserved equity for our multi-family acquisition.",
              name: "Callum Murphy",
              role: "Chief Investment Officer, Apex Partners",
              imageSrc: "https://img.b2bpic.net/free-photo/empty-dark-office-multinational-company-showcases-charts-insight-night-forecast-data-display_482257-136491.jpg",
              imageAlt: "dark office with illuminated data charts"
            },
            {
              quote: "Their deep institutional relationships enabled seamless refinancing for our industrial portfolio across three states.",
              name: "Imogen Coleman",
              role: "Capital Markets Head, Horizon Logistics",
              imageSrc: "https://img.b2bpic.net/free-photo/abstract-skyscraper-city_1139-57.jpg",
              imageAlt: "Abstract skyscraper in the city"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqNumberedRows" data-webild-section-id="FaqNumberedRows-1" data-section="faq">
        <FaqNumberedRows
          tag="Inquiry"
          title="Direct answers on capital placement"
          items={[
            {
              title: "What property types do you finance?",
              description: "We structure financing across multi-family, industrial, office, retail, and mixed-use commercial assets."
            },
            {
              title: "What is your typical deal size?",
              description: "We manage institutional transactions generally ranging between $10M and $250M."
            },
            {
              title: "Do you place capital for assets outside the United States?",
              description: "No, our primary underwriting focus is exclusively on domestic US commercial real estate assets."
            },
            {
              title: "How fast is the initial deal review?",
              description: "Initial deal assessment and preliminary term structuring occur within 48 hours of asset review."
            },
            {
              title: "What is the average timeline to close a transaction?",
              description: "Our firm averages a 35-day execution timeframe from initial term sheet acceptance to final transaction settlement."
            },
            {
              title: "What capital structures do you specialize in?",
              description: "We structure senior debt, mezzanine debt, bridge loans, and preferred equity tailored to sponsor requirements."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactTickForm" data-webild-section-id="ContactTickForm-1" data-section="contact">
        <ContactTickForm
          title="Discuss Your Capital Requirements"
          submitText="Submit Request"
          successText="Thank you. Our senior advisors will reply within one business day."
          readout="40.76 N, 73.97 W"
          sendingText="Submitting..."
          errorText="Unable to send. Please try again."
          labels={{
            name: "Full Name",
            email: "Work Email",
            company: "Sponsor or Firm Name",
            message: "Capital Requirements & Project Details"
          }}
        />
      </div>
    </>
  );
}

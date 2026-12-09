import { Outlet } from "react-router-dom";
import NavbarHudBar from "@/components/navbars/NavbarHudBar";
import FooterFieldWordmark from "@/components/sections/footer/FooterFieldWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-particles="architecture" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHudBar
          brand="Occident Capital Advisors"
          logoSrc="https://storage.googleapis.com/webild/users/user_3MwnkJfH29WHu8CWnsolPhpDo0Y/uploaded-1796703759689-9qmahybk.png"
          navItems={[
            {
              name: "Debt Solutions",
              href: "#services"
            },
            {
              name: "Underwriting",
              href: "#about"
            },
            {
              name: "Execution Track Record",
              href: "#process"
            },
            {
              name: "Client Testimonials",
              href: "#testimonial"
            },
            {
              name: "Advisory FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Request Debt Placement",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-particles="architecture" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterFieldWordmark
          brand="Occident Capital Advisors"
          showWordmark={false}
          logoSrc="https://storage.googleapis.com/webild/users/user_3MwnkJfH29WHu8CWnsolPhpDo0Y/uploaded-1796703759689-9qmahybk.png"
          secondaryLogoSrc="https://storage.googleapis.com/webild/users/user_3MwnkJfH29WHu8CWnsolPhpDo0Y/uploaded-1796776364021-c8fgqiw1.png"
          secondaryLogoHref="https://wesai.io/"
          secondaryLogoAlt="WesAI"
          offices={[
            "3031 N Rocky Point Dr W, Ste 600",
            "Tampa, FL 33607"
          ]}
          description="Occident Capital Advisors collaborates with experienced operators, capital partners, and industry professionals who value disciplined analysis, transparent communication, and reliable execution. Whether structuring complex credit solutions, developing targeted lending opportunities, or identifying value in distressed environments, we bring decades of bank‑level experience to every relationship. We offer a thoughtful, steady platform built to navigate cycles and create durable outcomes."
          disclaimer="Information on this website is for general informational purposes only and does not constitute an offer to sell, a solicitation to buy, or a recommendation regarding any security, investment product, or lending arrangement. Nothing herein should be construed as investment, legal, tax, or financial advice, and users should consult their own advisers. Any strategies, projections, or forward‑looking statements are inherently uncertain and actual results may differ materially. Occident Capital Advisors, LLC does not solicit capital, provide individualized investment advice, or conduct financial transactions through social media or encrypted messaging platforms, and any communication appearing to originate from our firm outside official channels may be fraudulent. Various lending activities, referenced herein, are provided in partnership with Castle Rock Capital Funding, LLC (NMLS 2318381) and are subject to credit approval, underwriting standards, and applicable laws. Equal Housing Opportunity. Use of this site constitutes acceptance of these terms and associated limitations. www.nmlsconsumeraccess.org"
          columns={[
            {
              title: "Business Debt",
              links: [
                {
                  text: "Corporate Growth Debt",
                  href: "#services"
                },
                {
                  text: "Owner-Occupied CRE",
                  href: "#services"
                },
                {
                  text: "Working Capital Lines",
                  href: "#services"
                },
                {
                  text: "Asset-Based Financing",
                  href: "#services"
                }
              ]
            },
            {
              title: "CRE Debt Solutions",
              links: [
                {
                  text: "CRE Acquisition & Bridge",
                  href: "#services"
                },
                {
                  text: "Construction Debt Facilities",
                  href: "#services"
                },
                {
                  text: "Mezzanine & Preferred Equity",
                  href: "#services"
                },
                {
                  text: "Permanent Refinancing",
                  href: "#services"
                }
              ]
            },
            {
              title: "Advisory & Firm",
              links: [
                {
                  text: "Underwriting Precision",
                  href: "#about"
                },
                {
                  text: "Execution Metrics",
                  href: "#process"
                },
                {
                  text: "Client Impact & Reviews",
                  href: "#testimonial"
                }
              ]
            },
            {
              title: "Contact Advisory",
              links: [
                {
                  text: "Submit Debt Request",
                  href: "#contact"
                },
                {
                  text: "Advisory FAQs",
                  href: "#faq"
                }
              ]
            }
          ]}
          copyright="© 2026 Occident Capital Advisors. All rights reserved."
          backToTop="Back to top"
          imageSrc="https://img.b2bpic.net/free-photo/building-night_1127-3365.jpg"
          imageAlt="Building in the night"
          ariaLabel="Site footer"
        />
      </footer>
    </div>
  );
}

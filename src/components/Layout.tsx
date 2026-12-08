import { Outlet } from "react-router-dom";
import NavbarHudBar from "@/components/navbars/NavbarHudBar";
import FooterFieldWordmark from "@/components/sections/footer/FooterFieldWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-particles="architecture" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHudBar
          brand="Occident Capital Advisors"
          logoSrc="https://storage.googleapis.com/webild/users/user_3MwnkJfH29WHu8CWnsolPhpDo0Y/uploaded-1796688655970-x6brpiug.png"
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
          logoSrc="https://storage.googleapis.com/webild/users/user_3MwnkJfH29WHu8CWnsolPhpDo0Y/uploaded-1796688655970-x6brpiug.png"
          offices={[
            "500 Park Avenue, Suite 1200, New York, NY 10022",
            "Miami, FL"
          ]}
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
                },
                {
                  text: "Advisory FAQs",
                  href: "#faq"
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
                  text: "contact@occidentcap.com",
                  href: "mailto:contact@occidentcap.com"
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

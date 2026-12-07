import { Outlet } from "react-router-dom";
import NavbarHudBar from "@/components/navbars/NavbarHudBar";
import FooterFieldWordmark from "@/components/sections/footer/FooterFieldWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-particles="architecture" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHudBar
          brand="Occident Capital"
          navItems={[
            {
              name: "Capital Solutions",
              href: "#services"
            },
            {
              name: "Underwriting",
              href: "#about"
            },
            {
              name: "Track Record",
              href: "#process"
            },
            {
              name: "FAQs",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Contact Advisory",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-particles="architecture" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterFieldWordmark
          brand="Occident Capital"
          offices={[
            "500 Park Avenue, Suite 1200, New York, NY 10022",
            "Miami, FL"
          ]}
          columns={[
            {
              title: "Company",
              links: [
                {
                  text: "About Us",
                  href: "#about"
                },
                {
                  text: "Track Record",
                  href: "#process"
                },
                {
                  text: "Client Endorsements",
                  href: "#testimonial"
                }
              ]
            },
            {
              title: "Capital Solutions",
              links: [
                {
                  text: "Bridge Loans",
                  href: "#services"
                },
                {
                  text: "Construction Financing",
                  href: "#services"
                },
                {
                  text: "Permanent Refinancing",
                  href: "#services"
                }
              ]
            },
            {
              title: "Advisory",
              links: [
                {
                  text: "Debt Placement",
                  href: "#services"
                },
                {
                  text: "Equity Structuring",
                  href: "#services"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "Schedule Consultation",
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
          imageSrc="https://img.b2bpic.net/free-photo/aerial-view-streets-office-building-business-district_107420-95718.jpg"
          imageAlt="Illuminated commercial skyscraper and office architecture at dusk"
          ariaLabel="Site footer"
        />
      </footer>
    </div>
  );
}

import { PROFILE } from "@/data/portfolioData";
import Shell from "./Shell";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import MobileActionBar from "./MobileActionBar";

// Header, footer and overlays shared by every page.
export default function PageShell({ children }) {
  const { name, title, resume, whatsapp } = PROFILE;
  return (
    <Shell>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader name={name} title={title} resume={resume} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
      <MobileActionBar resume={resume} whatsapp={whatsapp} />
    </Shell>
  );
}

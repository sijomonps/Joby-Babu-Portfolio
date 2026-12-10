import { navigation, profile } from "@/content/portfolio";
import { MobileMenu } from "./MobileMenu";

export function SiteHeader() {
  return (
    <header className="site-header wrap" id="top">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <a className="wordmark" href="#top">
        <span className="wordmark-mark" aria-hidden="true">JB</span>
        {profile.name}
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <MobileMenu links={navigation} />
    </header>
  );
}

import { profile } from "@/content/portfolio";

export function SiteFooter() {
  return (
    <footer className="site-footer wrap">
      <div className="footer-main">
        <p>{profile.name}</p>
        <div className="footer-links">
          {profile.email && <a href={`mailto:${profile.email}`}>Email {profile.name}</a>}
          <a href="#top">Back to top <span className="arrow" aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}

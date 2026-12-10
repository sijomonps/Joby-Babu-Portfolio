import { profile } from "@/content/portfolio";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-layout wrap">
        <div className="hero-copy">
          <p className="label hero-role">{profile.role}</p>
          <h1 id="hero-title">{profile.name}</h1>
          <p className="hero-affiliation">{profile.institution}</p>
          <p className="hero-focus">{profile.focus}</p>
          <a className="primary-action" href="#research">
            Explore research <span className="hero-action-icon arrow" aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="hero-media">
          <picture className="portrait">
            <source media="(max-width: 480px)" srcSet="/assets/jobi-babu-portrait-480.webp 480w, /assets/jobi-babu-portrait.webp 800w" sizes="(max-width: 359px) calc(100vw - 56px), calc(100vw - 72px)" />
            {/* Pre-sized local variants work directly in the static export. */}
            <img
              src="/assets/jobi-babu-portrait.webp"
              width={800}
              height={800}
              alt="Portrait of Dr. Jobi Babu seated outdoors"
              fetchPriority="high"
            />
          </picture>
        </div>
      </div>
    </section>
  );
}

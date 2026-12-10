import { featuredBook, publications, researchProjects } from "@/content/portfolio";

export function SelectedResearch() {
  return (
    <section className="page-section research" id="research" tabIndex={-1} aria-labelledby="research-title">
      <div className="wrap">
        <h2 className="section-title" id="research-title">Selected research</h2>
        <div className="layout-grid research-layout">
          <article className="book-feature">
            <p className="label book-label">Featured book</p>
            <h3>{featuredBook.title}</h3>
            <p className="book-subtitle">{featuredBook.subtitle}</p>
            <p className="label muted book-publication">{featuredBook.venue} · {featuredBook.year}</p>
            <p className="book-description">{featuredBook.description}</p>
          </article>
          <div className="bibliography">
            <h3 className="label list-title">Selected publications</h3>
            <ul className="publication-list">
              {publications.map(({ year, title, venue, href }) => (
                <li className="publication-row" key={title}>
                  <span className="label muted publication-year">{year}</span>
                  <span className="publication-venue muted">{venue}</span>
                  <cite className="publication-title">{href ? <a href={href}>{title}</a> : title}</cite>
                </li>
              ))}
            </ul>
            <div className="project-note">
              <h3 className="label">Selected projects</h3>
              <p>His research includes {researchProjects.join(" and ")}.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

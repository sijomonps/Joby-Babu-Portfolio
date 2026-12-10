import { teaching } from "@/content/portfolio";

export function Teaching() {
  return (
    <section className="page-section teaching" id="teaching" tabIndex={-1} aria-labelledby="teaching-title">
      <div className="wrap layout-grid teaching-layout">
        <div className="teaching-intro">
          <h2 className="section-title" id="teaching-title">Teaching and supervision</h2>
          <p>In the classroom and in the field, he works with social work students on their coursework, placements, and research.</p>
        </div>
        <ul className="teaching-list">
          {teaching.map(({ title, description }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

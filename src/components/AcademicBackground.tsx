import { appointments, education } from "@/content/portfolio";

type BackgroundEntry = { title: string; institution: string; period: string };

function BackgroundList({ label, entries }: { label: string; entries: BackgroundEntry[] }) {
  return (
    <div className="background-list">
      <h3 className="label list-title">{label}</h3>
      <ul>
        {entries.map(({ title, institution, period }) => (
          <li className="background-row" key={`${period}-${title}`}>
            <div>
              <p className="background-role">{title}</p>
              <p className="muted">{institution}</p>
            </div>
            <span className="label muted">{period}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AcademicBackground() {
  return (
    <section className="page-section background" id="background" tabIndex={-1} aria-labelledby="background-title">
      <div className="wrap">
        <h2 className="section-title" id="background-title">Academic background</h2>
        <div className="layout-grid background-layout">
          <BackgroundList label="Teaching appointments" entries={appointments} />
          <BackgroundList label="Qualifications" entries={education} />
        </div>
      </div>
    </section>
  );
}

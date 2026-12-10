import { communityWork } from "@/content/portfolio";
import { CommunityAccent } from "./CommunityAccent";

export function CommunityWork() {
  return (
    <section className="page-section community" id="community" tabIndex={-1} aria-labelledby="community-title">
      <div className="wrap">
        <h2 className="section-title" id="community-title">Community work</h2>
        <div className="community-content">
          <CommunityAccent />
          {communityWork.map(({ place, description }) => (
            <article className="community-row layout-grid" key={place}>
              <h3>{place}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

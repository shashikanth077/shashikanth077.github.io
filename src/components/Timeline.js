import {
  careerTimeline,
  timelineIntro,
} from "../constants";

const Timeline = () => {
  return (
    <section className="section" id="timeline">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow">{timelineIntro.eyebrow}</span>
          <h2>{timelineIntro.heading}</h2>
          <p>{timelineIntro.description}</p>
        </div>

        <div className="timeline">
          {careerTimeline.map((item, i) => (
            <div
              key={i}
              className={`timeline-item reveal reveal-delay-${Math.min(i + 1, 4)}`}
            >
              <div className="timeline-dot" />
              <div className="timeline-card">
                <div className="timeline-header">
                  <span className="timeline-company">
                    {item.company}
                    {item.current && (
                      <span className="timeline-current">Current</span>
                    )}
                  </span>
                  <span className="timeline-date">{item.date}</span>
                </div>
                <p className="timeline-role">{item.role}</p>
                <p className="timeline-desc">{item.description}</p>
                <div className="timeline-tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="timeline-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
export default Timeline;

import type { CSSProperties, ReactNode } from "react";
import { experience, type SkillName } from "../../content/portfolio";
import { experiencePath, experiencePathSize, experienceWaypoints } from "./experience-path";
import { SectionTitle } from "../shared/section-title";

const { width, height } = experiencePathSize;
const route = experiencePath(width, height);

const skillIcons: Record<SkillName, { color: string; art: ReactNode }> = {
  C: {
    color: "#2b5b84",
    art: <><circle cx="12" cy="12" r="9" /><path d="M15.2 9.4a4.2 4.2 0 1 0 0 5.2" /></>,
  },
  Java: {
    color: "#b8501c",
    art: <><path d="M6 12h9v4a4.5 4.5 0 0 1-9 0v-4Z" /><path d="M15 13h2.2a1.8 1.8 0 0 1 0 3.6H15M8 8c0-1.4 1.5-1.6 1.5-3M12 8c0-1.4 1.5-1.6 1.5-3M5 20h11" /></>,
  },
  JavaScript: {
    color: "#9a7600",
    art: <><rect x="3.5" y="3.5" width="17" height="17" rx="3" /><text x="7.2" y="16.2" fill="currentColor" stroke="none" fontSize="9.5" fontWeight="800">JS</text></>,
  },
  SQL: {
    color: "#31678d",
    art: <><ellipse cx="12" cy="5.5" rx="7" ry="3" /><path d="M5 5.5v13c0 4 14 4 14 0v-13M5 12c0 4 14 4 14 0" /></>,
  },
  HTML5: {
    color: "#c1441d",
    art: <><path d="m4.5 4 1.4 14.2L12 20l6.1-1.8L19.5 4H4.5Z" /><path d="M8.5 8.5h7l-.3 3H9l.3 3 2.7.8 2.7-.8.2-1.8" /></>,
  },
  CSS3: {
    color: "#1f62a5",
    art: <><path d="m4.5 4 1.4 14.2L12 20l6.1-1.8L19.5 4H4.5Z" /><path d="M8.5 8.5h7l-.4 3h-5.2m5 0-.4 3.5-2.5.8-2.5-.8" /></>,
  },
  React: {
    color: "#087d9a",
    art: <><ellipse cx="12" cy="12" rx="10.5" ry="4.1" /><ellipse cx="12" cy="12" rx="10.5" ry="4.1" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10.5" ry="4.1" transform="rotate(120 12 12)" /><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" /></>,
  },
  "Node.js": {
    color: "#2e7330",
    art: <><path d="M12 3 4.5 7.3v9.4L12 21l7.5-4.3V7.3L12 3Z" /><path d="M9.5 14.5V9.5l5 5V9.5" /></>,
  },
  "Express.js": {
    color: "#26323d",
    art: <><circle cx="12" cy="12" r="9.2" /><path d="M8 9.5h4.2M8 12h3.5M8 14.5h4.2M13.5 9.5l3 5m0-5-3 5" /></>,
  },
  MongoDB: {
    color: "#287638",
    art: <><path d="M12 3.5c3.6 3.5 4.8 7.1 4.2 10.6-.4 2.3-2 4.2-4.2 5.4-2.2-1.2-3.8-3.1-4.2-5.4C7.2 10.6 8.4 7 12 3.5Z" /><path d="M12 7v14" /></>,
  },
  MySQL: {
    color: "#1b5e7a",
    art: <><ellipse cx="12" cy="6" rx="6.5" ry="2.7" /><path d="M5.5 6v11.5c0 2 13 2 13 0V6M5.5 11.8c0 2 13 2 13 0" /></>,
  },
  Git: {
    color: "#c24426",
    art: <><path d="m12 3 9 9-9 9-9-9 9-9Z" /><circle cx="12" cy="9" r="1.4" fill="currentColor" stroke="none" /><circle cx="12" cy="15" r="1.4" fill="currentColor" stroke="none" /><circle cx="15.5" cy="12" r="1.4" fill="currentColor" stroke="none" /><path d="M12 9v6m0-4.5 3.5 1.5" /></>,
  },
  GitHub: {
    color: "#172330",
    art: <><circle cx="12" cy="12" r="9.2" /><path d="M9.5 19.5v-2.4c0-.8.3-1.4.8-1.7-2.2-.3-3.8-1.3-3.8-3.8 0-.9.3-1.7.9-2.3-.1-.4-.3-1.3.1-2.2 0 0 .8-.2 2.4.9a8 8 0 0 1 4.2 0c1.6-1.1 2.4-.9 2.4-.9.4.9.2 1.8.1 2.2.6.6.9 1.4.9 2.3 0 2.5-1.6 3.5-3.8 3.8.5.4.8 1 .8 1.9v2.2" /></>,
  },
  Postman: {
    color: "#c95324",
    art: <><circle cx="12" cy="12" r="9" /><path d="m8.5 14.5 6.8-5.3-2.1 7.3-1.9-2-2.8 0Z" /></>,
  },
  "VS Code": {
    color: "#1969a8",
    art: <><path d="m16.5 4.2 3.5 1.7v12.2l-3.5 1.7-9.2-8.4 9.2-7.2Z" /><path d="M4.5 8.8 16.5 19.8M4.5 15.2 16.5 4.2" /></>,
  },
};

export function ExperienceRoute() {
  return (
    <section className="experience wrap" id="experience" aria-labelledby="experience-title">
      <header>
        <p className="section-label" data-text-reveal="copy">Education &amp; certifications</p>
        <SectionTitle id="experience-title" lines={[{ text: "Journey", accent: "." }]} />
      </header>

      <div className="experience-map">
        <svg className="experience-map-svg" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true" fill="none">
          <defs>
            <mask id="experience-route-mask">
              <path className="experience-route-reveal" d={route} />
            </mask>
            <clipPath id="experience-mobile-clip">
              <rect className="experience-mobile-reveal" />
            </clipPath>
          </defs>
          <path className="experience-track" d={route} vectorEffect="non-scaling-stroke" />
          <path className="experience-trace" d={route} vectorEffect="non-scaling-stroke" mask="url(#experience-route-mask)" />
        </svg>
        <div className="experience-plane" aria-hidden="true">
          <svg viewBox="0 0 32 32" strokeLinecap="round" strokeLinejoin="round">
            <path fill="#fffdf3" d="M29 14.2a2 2 0 0 1 0 3.6l-8 .5-7 11.2h-3l3.8-11-7-.4-3.3 4.4H2l1.8-6.5L2 9.5h2.5l3.3 4.4 7-.4-3.8-11h3l7 11.2Z" />
            <path fill="none" d="M26.3 15.3v1.4" />
          </svg>
        </div>

        <ol className="experience-stops">
          {experience.map(({ period, title, place, detail, skills }, index) => (
            <li
              className="experience-stop"
              data-flight-stop
              key={title}
              style={{ "--stop-offset": 1 - experienceWaypoints[index].x / width } as CSSProperties}
            >
              <span className="experience-waypoint" aria-hidden="true" />
              <article className="experience-entry">
                <p className="experience-period">{period}</p>
                <h3 aria-label={title}>
                  {title.split(" ").map((word, wordIndex) => (
                    <span className="experience-word" aria-hidden="true" key={wordIndex}>
                      <span style={{ "--word-index": wordIndex } as CSSProperties}>{word}{" "}</span>
                    </span>
                  ))}
                </h3>
                <p className="experience-place">{place}</p>
                <p className="experience-detail">{detail}</p>
                {skills.length > 0 && (
                  <ul className="experience-skills" aria-label="Skills">
                    {skills.map((name, skillIndex) => (
                      <li key={name} style={{ "--skill-index": skillIndex } as CSSProperties}>
                        <span className="experience-skill">
                          <svg style={{ color: skillIcons[name].color }} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            {skillIcons[name].art}
                          </svg>
                          <span>{name}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

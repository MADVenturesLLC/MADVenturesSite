import builds from "@/lib/lab.json";
import { LabFigure } from "./lab-figure";
import { Reveal, RevealGroup, RevealItem } from "./motion";
import { Tilt } from "./tilt";

const filters = [
  ["all", "All"],
  ["ai", "AI & Systems"],
  ["ops", "Fintech & Ops"],
  ["media", "Media & Music"],
  ["sports", "Sports & Interactive"],
] as const;

/** The browser owns both selection and disclosure, including before hydration. */
export function Lab() {
  return (
    <section className="lab" id="lab" aria-labelledby="lab-name lab-heading">
      <div className="shell">
        <Reveal className="lab__intro">
          <div>
            <p id="lab-name" className="label label-accent label--flag">MADVentures Lab</p>
            <h2 className="t-heading" id="lab-heading">What we’re building</h2>
          </div>
          <p className="lab__note">
            These builds are in development or for internal use only.
          </p>
        </Reveal>

        <fieldset className="lab__filters">
          <legend className="visually-hidden">Filter builds by category</legend>
          {filters.map(([id, label]) => (
            <label key={id}>
              <input
                className="visually-hidden"
                type="radio"
                name="category"
                value={id}
                defaultChecked={id === "all"}
              />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>

        <RevealGroup as="ul" className="lab__builds" stagger={0.065}>
          {builds.map((build) => (
            <RevealItem as="li" key={build.id}>
              <Tilt className="build" max={2.5} contentClassName="build__panel">
                <details data-category={build.category}>
                  <summary>
                    <LabFigure id={build.id} />
                    <span className="build__copy">
                      <span className="label label-accent">{build.category}</span>
                      <span className="build__name">{build.name}</span>
                      <span className="build__summary">{build.summary}</span>
                      <span className="stage-tag">
                        <span className="stage-tag__dot" aria-hidden="true" />
                        {build.stage}
                      </span>
                    </span>
                    <span className="build__plus" aria-hidden="true" />
                  </summary>
                  <div className="build__detail">
                    <p>{build.detail}</p>
                    <p>{build.focus}</p>
                  </div>
                </details>
              </Tilt>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

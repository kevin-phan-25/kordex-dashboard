import { ArrowRight, Check, CircleAlert, Clock3, Compass } from "lucide-react";
import { Eyebrow, PageHero, SectionHeading } from "@/components/marketing";
import { maturityItems } from "@/lib/content";

export const metadata = {
  title: "Roadmap and maturity",
  description:
    "Canonical KORDEX implementation status, M3 qualification record, and planned capabilities.",
  alternates: { canonical: "/roadmap" },
  openGraph: { url: "/roadmap" },
};

const icons = {
  IMPLEMENTED: Check,
  "LAB DEMONSTRATED": Check,
  "IN QUALIFICATION": Clock3,
  "QUALIFICATION PENDING": Clock3,
  PLANNED: Compass,
};
const groups = [
  "IMPLEMENTED",
  "LAB DEMONSTRATED",
  "IN QUALIFICATION",
  "QUALIFICATION PENDING",
  "PLANNED",
] as const;
const groupClass = {
  IMPLEMENTED: "implemented",
  "LAB DEMONSTRATED": "in-qualification",
  "IN QUALIFICATION": "in-qualification",
  "QUALIFICATION PENDING": "in-qualification",
  PLANNED: "planned",
};
const groupType = {
  IMPLEMENTED: "implemented",
  "LAB DEMONSTRATED": "lab-demonstrated",
  "IN QUALIFICATION": "in-qualification",
  "QUALIFICATION PENDING": "qualification-pending",
  PLANNED: "planned",
};
const groupDescription = {
  IMPLEMENTED: "Available in source with documented operational boundaries.",
  "LAB DEMONSTRATED":
    "A bounded lab demonstration is evidence of that scenario only; it does not accept qualification rows.",
  "IN QUALIFICATION": "Code exists; real-infrastructure qualification evidence is still open.",
  "QUALIFICATION PENDING":
    "Implemented capabilities await their stated prerequisite evidence before qualification begins.",
  PLANNED: "Future direction without a published release date.",
};

export default function RoadmapPage() {
  return (
    <>
      <PageHero
        eyebrow="ROADMAP & MATURITY"
        title="Clear status. No implied delivery dates."
        description="A reviewed record of implemented capabilities, bounded demonstrations, qualification status, and planned work."
      />
      <section className="section-pad">
        <div className="shell">
          <SectionHeading
            eyebrow="CAPABILITY MATRIX"
            title="Implementation, demonstrations, and qualification are distinct."
            description="Execution gates stay off until required real-host evidence is accepted."
          />
          {groups.map((group) => {
            const Icon = icons[group];
            return (
              <section className={`maturity-group maturity-group-${groupType[group]}`} key={group}>
                <div className={`maturity-heading ${groupClass[group]}`}>
                  <span>
                    <Icon size={16} />
                  </span>
                  <div>
                    <h2>{group}</h2>
                    <p>{groupDescription[group]}</p>
                  </div>
                  <span className="maturity-count">
                    {maturityItems
                      .filter((item) => item.status === group)
                      .length.toString()
                      .padStart(2, "0")}
                  </span>
                </div>
                <div className="maturity-list">
                  {maturityItems
                    .filter((item) => item.status === group)
                    .map((item) => (
                      <article key={item.title}>
                        <span className="maturity-item-dot" />
                        <div>
                          <h3>{item.title}</h3>
                          <p>{item.detail}</p>
                        </div>
                        <span className="maturity-state">{item.status}</span>
                      </article>
                    ))}
                </div>
              </section>
            );
          })}
        </div>
      </section>
      <section className="roadmap-callout">
        <div className="shell roadmap-callout-inner">
          <span className="roadmap-callout-icon">
            <CircleAlert size={18} />
          </span>
          <div>
            <Eyebrow>M3 QUALIFICATION BAR</Eyebrow>
            <h2>A simulator pass is not production upgrade evidence.</h2>
            <p>
              M3 is NOT COMPLETE: 0/22 real-host qualification scenarios are accepted. Fixtures,
              simulators, and Kubernetes envtest results do not count as real-host qualification.
              Required coverage is 11 scenarios on Debian 13 Trixie at the current stable point
              release and 11 on genuine RHEL 9.8 or later (Ubuntu is supplemental only). M4, M5, and
              M6 remain gated until their required preceding milestones are accepted.
            </p>
            <a
              className="text-link"
              href="https://github.com/kevin-phan-25/kordex/blob/main/docs/production-upgrade-requirements.md"
            >
              Read full qualification record on GitHub
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

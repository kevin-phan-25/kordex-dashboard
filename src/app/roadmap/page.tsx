import { ArrowRight, Check, CircleAlert, Clock3, Compass } from "lucide-react";
import { CallToAction, Eyebrow, PageHero, SectionHeading } from "@/components/marketing";
import { maturityItems } from "@/lib/content";

export const metadata = {
  title: "Roadmap and maturity",
  description:
    "Review Kordex implemented capabilities, qualification work, and planned product directions without delivery date promises.",
  alternates: { canonical: "/roadmap" },
  openGraph: { url: "/roadmap" },
};
const icons = { IMPLEMENTED: Check, "IN QUALIFICATION": Clock3, PLANNED: Compass };

export default function RoadmapPage() {
  const groups = ["IMPLEMENTED", "IN QUALIFICATION", "PLANNED"] as const;
  return (
    <>
      <PageHero
        eyebrow="ROADMAP & MATURITY"
        title="Clear product status. No implied delivery dates."
        description="This maturity view reflects the current implementation and qualification record. Implementation evidence, disposable infrastructure evidence, and production readiness are distinct."
      />
      <section className="section-pad">
        <div className="shell">
          <SectionHeading
            eyebrow="CURRENT PRODUCT MATURITY"
            title="Know what is available and what remains to qualify."
            description="Delivery workstreams are not release promises. Execution gates remain disabled until their acceptance evidence is complete."
          />
          {groups.map((group) => {
            const Icon = icons[group];
            return (
              <section className="maturity-group" key={group}>
                <div className={`maturity-heading ${group.toLowerCase().replaceAll(" ", "-")}`}>
                  <span>
                    <Icon size={16} />
                  </span>
                  <div>
                    <h2>{group}</h2>
                    <p>
                      {group === "IMPLEMENTED"
                        ? "Available implementation with its specific operational boundaries."
                        : group === "IN QUALIFICATION"
                          ? "Code and deployment work exists; required real-world evidence remains incomplete."
                          : "Future direction without a published date or qualified capability."}
                    </p>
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
            <Eyebrow>QUALIFICATION PRINCIPLE</Eyebrow>
            <h2>A simulator pass is not production upgrade evidence.</h2>
            <p>
              M3 is NOT COMPLETE: 0/22 real-host qualification scenarios are accepted. Fixtures,
              simulators, and Kubernetes envtest results do not count as real-host qualification.
              The required real-host coverage is 11 scenarios on Debian 13 Trixie at the current
              stable point release selected for the lab and 11 on genuine RHEL 9.8 or later. The
              single bounded package-and-reboot demonstration does not accept a matrix row. M4, M5,
              and M6 remain gated until their required preceding milestones are accepted.
            </p>
            <a
              className="text-link"
              href="https://github.com/kevin-phan-25/kordex/blob/main/docs/production-upgrade-requirements.md"
            >
              Open the source qualification record
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>
      <CallToAction />
    </>
  );
}

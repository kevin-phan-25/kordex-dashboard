"use client";

import { useState } from "react";
import { Check, CircleAlert, Fingerprint, LockKeyhole, ShieldCheck } from "lucide-react";

type Scenario = "eligible" | "blocked";

export function SafetyDemo() {
  const [scenario, setScenario] = useState<Scenario>("blocked");
  const blocked = scenario === "blocked";

  return (
    <section className="home-section safety-demo-section" id="local-safety">
      <div className="shell safety-demo-layout">
        <div className="safety-demo-copy">
          <span className="section-kicker">INDEPENDENT LOCAL SAFETY</span>
          <h2>Central authority does not mean unlimited authority.</h2>
          <p>
            The hub binds an approved operation to exact targets and a plan. The local operator
            checks current conditions before execution and reports why work can or cannot proceed.
          </p>
          <ol className="safety-demo-sequence" aria-label="Kordex maintenance coordination flow">
            {["Discover", "Evaluate", "Authorize", "Delegate", "Enforce", "Verify"].map(
              (step, index) => (
                <li key={step}>
                  <span>0{index + 1}</span>
                  <b>{step}</b>
                </li>
              ),
            )}
          </ol>
          <div
            className="scenario-selector"
            role="group"
            aria-label="Choose an illustrative safety scenario"
          >
            <button
              type="button"
              aria-pressed={!blocked}
              className={!blocked ? "active" : ""}
              onClick={() => setScenario("eligible")}
            >
              <Check size={15} /> Eligible operation
            </button>
            <button
              type="button"
              aria-pressed={blocked}
              className={blocked ? "active" : ""}
              onClick={() => setScenario("blocked")}
            >
              <CircleAlert size={15} /> Blocked by disruption budget
            </button>
          </div>
          <p className="illustration-disclaimer">
            Illustrative only. This page does not contact a Kordex service or execute infrastructure
            work.
          </p>
        </div>

        <div className="safety-demo-card" aria-live="polite">
          <div className="safety-demo-head">
            <div>
              <span>LOCAL OPERATOR REVIEW</span>
              <b>example-east-01 · worker-02</b>
            </div>
            <span className={blocked ? "safety-result blocked" : "safety-result eligible"}>
              {blocked ? "BLOCKED" : "ELIGIBLE"}
            </span>
          </div>
          <ol className="safety-checklist">
            <li className="complete">
              <span>
                <Check size={13} />
              </span>
              <div>
                <b>Targets selected</b>
                <small>example-east-01 / worker-02</small>
              </div>
            </li>
            <li className="complete">
              <span>
                <Fingerprint size={13} />
              </span>
              <div>
                <b>Plan approved</b>
                <small>Separate reviewer · bound to this plan</small>
              </div>
            </li>
            <li className={blocked ? "blocked" : "complete"}>
              <span>{blocked ? <CircleAlert size={13} /> : <Check size={13} />}</span>
              <div>
                <b>Local disruption check</b>
                <small>
                  {blocked
                    ? "payments-api PDB allows 0 disruptions"
                    : "Required local checks report eligible"}
                </small>
              </div>
            </li>
            <li className={blocked ? "held" : "complete"}>
              <span>{blocked ? <LockKeyhole size={13} /> : <ShieldCheck size={13} />}</span>
              <div>
                <b>{blocked ? "Operation held" : "Operation may proceed"}</b>
                <small>
                  {blocked
                    ? "Approval cannot bypass the operator veto"
                    : "Bounded work is still checked at execution"}
                </small>
              </div>
            </li>
          </ol>
          <div className={`safety-explanation ${blocked ? "blocked" : "eligible"}`}>
            {blocked ? <CircleAlert size={16} /> : <ShieldCheck size={16} />}
            <p>
              {blocked
                ? "The local operator keeps this operation blocked because disruption is not currently allowed. Resolve the workload condition and review the plan again."
                : "This sample meets the illustrated local checks. Eligibility is not a guarantee; the operator checks again when work is admitted."}
            </p>
          </div>
          <div className="safety-demo-foot">
            <span>
              <LockKeyhole size={13} /> Signed operation · local policy applies
            </span>
            <span>Sample scenario</span>
          </div>
        </div>
      </div>
    </section>
  );
}

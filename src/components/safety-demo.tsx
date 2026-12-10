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
          <span className="section-kicker">ENFORCED EXECUTION</span>
          <h2>Central approval cannot override local safety.</h2>
          <p>
            The hub signs and delegates bounded work. The in-cluster operator checks live disruption
            budgets and holds the operation if conditions aren&apos;t safe.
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
                <b>Target bound</b>
                <small>example-east-01 / worker-02</small>
              </div>
            </li>
            <li className="complete">
              <span>
                <Fingerprint size={13} />
              </span>
              <div>
                <b>Plan approved</b>
                <small>Independent reviewer · signed request</small>
              </div>
            </li>
            <li className={blocked ? "blocked" : "complete"}>
              <span>{blocked ? <CircleAlert size={13} /> : <Check size={13} />}</span>
              <div>
                <b>Local disruption check</b>
                <small>
                  {blocked
                    ? "payments-api PDB allows 0 disruptions"
                    : "All local disruption checks pass"}
                </small>
              </div>
            </li>
            <li className={blocked ? "held" : "complete"}>
              <span>{blocked ? <LockKeyhole size={13} /> : <ShieldCheck size={13} />}</span>
              <div>
                <b>{blocked ? "Operation held" : "Ready to proceed"}</b>
                <small>
                  {blocked
                    ? "Hub approval cannot bypass operator veto"
                    : "Re-checked at execution admission"}
                </small>
              </div>
            </li>
          </ol>
          <div className={`safety-explanation ${blocked ? "blocked" : "eligible"}`}>
            {blocked ? <CircleAlert size={16} /> : <ShieldCheck size={16} />}
            <p>
              {blocked
                ? "Held by the local operator until the disruption budget allows eviction."
                : "Eligible under current checks; the operator re-verifies before draining."}
            </p>
          </div>
          <div className="safety-demo-foot">
            <span>
              <LockKeyhole size={13} /> Signed operation · local veto active
            </span>
            <span>Sample scenario</span>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import {
  ArrowRight,
  Check,
  CircleAlert,
  LockKeyhole,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";

const letters = [
  {
    letter: "K",
    word: "Kubernetes",
    line: "Supported fleet context",
    detail:
      "Bring cluster, node, and workload context into one maintenance view across the environments you operate.",
    architecture:
      "Kordex coordinates supported Kubernetes environments; inventory visibility does not imply every provider path is production-qualified.",
    visual:
      "Kubernetes clusters across cloud, data-center, and restricted environments, connected to one fleet view.",
  },
  {
    letter: "O",
    word: "Orchestrated",
    line: "Coordinate reviewed changes",
    detail:
      "Plan a change against explicit targets, review the impact, and follow its status from the management plane.",
    architecture: "Campaigns bind maintenance intent to selected targets and a reviewable plan.",
    visual: "A Kordex hub coordinating three distributed environments through a shared plan.",
  },
  {
    letter: "R",
    word: "Reliable",
    line: "Check safety, verify recovery",
    detail:
      "Check readiness and disruption conditions before a supported operation proceeds, then verify the reported recovery.",
    architecture:
      "A blocked operation remains held until its safety conditions are met; recovery is observed and recorded.",
    visual:
      "A maintenance path gated by workload readiness, disruption checks, and recovery verification.",
  },
  {
    letter: "D",
    word: "Delegation",
    line: "Delegate bounded work",
    detail:
      "Authorize bounded work centrally and delegate it to the environment responsible for execution.",
    architecture:
      "Signed requests carry target and policy context to local components; authorization is distinct from local approval to proceed.",
    visual: "A signed, target-bound request moving from the Kordex hub to a local agent.",
  },
  {
    letter: "E",
    word: "Enforced",
    line: "Local checks can veto",
    detail:
      "The local operator checks current cluster conditions and can veto a centrally authorized operation.",
    architecture:
      "The management plane cannot bypass local blockers such as a PodDisruptionBudget constraint.",
    visual: "A local safety shield holding an authorized operation when disruption is not allowed.",
  },
  {
    letter: "X",
    word: "eXecution",
    line: "Execute supported paths",
    detail:
      "Execute only supported maintenance paths, observe workload recovery, and keep the result tied to its authorization.",
    architecture:
      "Host package and provider upgrade paths remain opt-in and not production-qualified.",
    visual:
      "A controlled operation progressing from authorization through execution to recovery verification.",
  },
] as const;

function LetterDiagram({ index }: { index: number }) {
  const line = (x1: number, y1: number, x2: number, y2: number, key: string) => (
    <line key={key} x1={x1} y1={y1} x2={x2} y2={y2} className="signature-diagram-line" />
  );

  if (index === 0) {
    return (
      <svg viewBox="0 0 520 300" role="img" aria-label={letters[0].visual}>
        <path d="M60 150H460" className="signature-diagram-line is-dashed" />
        {[
          { x: 110, title: "EXAMPLE-EAST" },
          { x: 260, title: "DATA CENTER" },
          { x: 410, title: "EXAMPLE-WEST" },
        ].map(({ x, title }, group) => (
          <g key={title} transform={`translate(${x} 90)`}>
            <rect
              x="-52"
              y="0"
              width="104"
              height="105"
              rx="10"
              className="signature-diagram-box"
            />
            {[0, 1, 2].map((row) =>
              [0, 1].map((col) => (
                <rect
                  key={`${row}-${col}`}
                  x={-26 + col * 31}
                  y={22 + row * 25}
                  width="16"
                  height="13"
                  rx="3"
                  className={
                    group === 1 && row === 1
                      ? "signature-diagram-node is-cyan"
                      : "signature-diagram-node"
                  }
                />
              )),
            )}
            <text x="0" y="127" textAnchor="middle">
              {title}
            </text>
          </g>
        ))}
        <circle cx="260" cy="150" r="7" className="signature-diagram-pulse" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 520 300" role="img" aria-label={letters[1].visual}>
        {[
          line(260, 146, 106, 74, "a"),
          line(260, 146, 414, 74, "b"),
          line(260, 146, 106, 226, "c"),
          line(260, 146, 414, 226, "d"),
        ]}
        {[
          { x: 260, y: 146, title: "KORDEX HUB", main: true },
          { x: 106, y: 74, title: "CLUSTER A" },
          { x: 414, y: 74, title: "CLUSTER B" },
          { x: 106, y: 226, title: "SITE C" },
          { x: 414, y: 226, title: "AUDIT" },
        ].map((node) => (
          <g key={node.title}>
            <rect
              x={node.x - (node.main ? 70 : 53)}
              y={node.y - 22}
              width={node.main ? 140 : 106}
              height="44"
              rx="9"
              className={node.main ? "signature-diagram-box is-hub" : "signature-diagram-box"}
            />
            <text x={node.x} y={node.y + 4} textAnchor="middle">
              {node.title}
            </text>
          </g>
        ))}
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg viewBox="0 0 520 300" role="img" aria-label={letters[2].visual}>
        {["WORKLOAD READY", "DISRUPTION CHECK", "RECOVERY VERIFIED"].map((item, i) => (
          <g key={item} transform={`translate(46 ${48 + i * 74})`}>
            <rect width="344" height="48" rx="9" className="signature-diagram-box" />
            <circle
              cx="24"
              cy="24"
              r="10"
              className={
                i === 1 ? "signature-diagram-node is-amber" : "signature-diagram-node is-cyan"
              }
            />
            <text x="48" y="29">
              {item}
            </text>
            <Check x="302" y="15" size="18" className="signature-diagram-check" />
          </g>
        ))}
        <path d="M424 72v146" className="signature-diagram-line is-dashed" />
        <circle cx="424" cy="222" r="16" className="signature-diagram-node is-cyan" />
      </svg>
    );
  }
  if (index === 3) {
    return (
      <svg viewBox="0 0 520 300" role="img" aria-label={letters[3].visual}>
        {line(135, 150, 380, 150, "delegation-link")}
        <rect
          x="34"
          y="100"
          width="170"
          height="100"
          rx="12"
          className="signature-diagram-box is-hub"
        />
        <text x="119" y="138" textAnchor="middle">
          KORDEX HUB
        </text>
        <text x="119" y="165" textAnchor="middle" className="signature-diagram-muted">
          approved plan
        </text>
        <rect x="318" y="100" width="170" height="100" rx="12" className="signature-diagram-box" />
        <text x="403" y="138" textAnchor="middle">
          LOCAL AGENT
        </text>
        <text x="403" y="165" textAnchor="middle" className="signature-diagram-muted">
          bounded request
        </text>
        <rect x="224" y="126" width="72" height="48" rx="8" className="signature-diagram-token" />
        <LockKeyhole x="249" y="141" size="22" className="signature-diagram-check" />
        <circle cx="260" cy="150" r="34" className="signature-diagram-ring" />
      </svg>
    );
  }
  if (index === 4) {
    return (
      <svg viewBox="0 0 520 300" role="img" aria-label={letters[4].visual}>
        <rect
          x="34"
          y="100"
          width="150"
          height="96"
          rx="12"
          className="signature-diagram-box is-hub"
        />
        <text x="109" y="139" textAnchor="middle">
          AUTHORIZED
        </text>
        <text x="109" y="165" textAnchor="middle" className="signature-diagram-muted">
          signed request
        </text>
        <path d="M184 148h76" className="signature-diagram-line is-dashed" />
        <ShieldCheck x="256" y="86" size="104" className="signature-diagram-shield" />
        <rect
          x="354"
          y="100"
          width="132"
          height="96"
          rx="12"
          className="signature-diagram-box is-blocked"
        />
        <CircleAlert x="409" y="113" size="22" className="signature-diagram-alert" />
        <text x="420" y="158" textAnchor="middle">
          HELD
        </text>
        <text x="420" y="180" textAnchor="middle" className="signature-diagram-muted">
          PDB allows 0
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 520 300" role="img" aria-label={letters[5].visual}>
      {[
        { x: 62, name: "AUTHORIZE", active: false },
        { x: 187, name: "EXECUTE", active: true },
        { x: 312, name: "RECOVER", active: false },
        { x: 437, name: "VERIFY", active: false },
      ].map((step, i) => (
        <g key={step.name}>
          {i < 3 && line(step.x + 17, 145, step.x + 108, 145, `x-${i}`)}
          <circle
            cx={step.x}
            cy="145"
            r="19"
            className={step.active ? "signature-diagram-node is-cyan" : "signature-diagram-node"}
          />
          <text x={step.x} y="194" textAnchor="middle">
            {step.name}
          </text>
          {step.active && <circle cx={step.x} cy="145" r="30" className="signature-diagram-ring" />}
        </g>
      ))}
      <text x="260" y="254" textAnchor="middle" className="signature-diagram-muted">
        Host and provider upgrades remain opt-in and unqualified
      </text>
    </svg>
  );
}

export function KordexHubVisual() {
  return (
    <div
      className="kordex-hub-visual"
      aria-label="Illustrative Kordex hub-and-spoke maintenance flow"
    >
      <div className="hub-visual-topline">
        <span>
          <i /> ILLUSTRATIVE COORDINATION FLOW
        </span>
        <span>NO LIVE INFRASTRUCTURE</span>
      </div>
      <svg
        className="hub-network-svg"
        viewBox="0 0 640 420"
        role="img"
        aria-label="A central Kordex Hub plans and signs a maintenance request. A local operator checks safety before execution, with the outcome returned for verification."
      >
        <defs>
          <linearGradient id="hub-wire" x1="0" x2="1">
            <stop stopColor="#2563EB" stopOpacity=".26" />
            <stop offset="1" stopColor="#38BDF8" stopOpacity=".9" />
          </linearGradient>
          <radialGradient id="hub-glow">
            <stop stopColor="#38BDF8" stopOpacity=".26" />
            <stop offset="1" stopColor="#38BDF8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="320" cy="207" r="166" fill="url(#hub-glow)" />
        <path
          d="M160 104 277 181M480 104 363 181M160 310 277 233M480 310 363 233"
          className="hub-network-line"
        />
        <path
          d="M175 104H274M366 104H465M175 310H274M366 310H465"
          className="hub-network-line hub-network-dash"
        />
        <g className="hub-node-card" transform="translate(48 70)">
          <rect width="126" height="72" rx="12" />
          <text x="18" y="28">
            CLUSTER A
          </text>
          <text x="18" y="51" className="hub-node-sub">
            sample inventory
          </text>
          <circle cx="108" cy="18" r="4" className="hub-status" />
        </g>
        <g className="hub-node-card" transform="translate(466 70)">
          <rect width="126" height="72" rx="12" />
          <text x="18" y="28">
            CLUSTER B
          </text>
          <text x="18" y="51" className="hub-node-sub">
            self-managed
          </text>
          <circle cx="108" cy="18" r="4" className="hub-status" />
        </g>
        <g className="hub-node-card" transform="translate(48 274)">
          <rect width="126" height="72" rx="12" />
          <text x="18" y="28">
            LOCAL AGENT
          </text>
          <text x="18" y="51" className="hub-node-sub">
            signed request
          </text>
          <circle cx="108" cy="18" r="4" className="hub-status" />
        </g>
        <g className="hub-node-card" transform="translate(466 274)">
          <rect width="126" height="72" rx="12" />
          <text x="18" y="28">
            LOCAL OPERATOR
          </text>
          <text x="18" y="51" className="hub-node-sub">
            safety veto
          </text>
          <path d="M107 12 113 15v6c0 4-2 7-6 9-4-2-6-5-6-9v-6z" className="hub-shield" />
        </g>
        <g className="hub-core">
          <rect x="230" y="154" width="180" height="106" rx="18" />
          <text x="320" y="190" textAnchor="middle" className="hub-core-title">
            KORDEX HUB
          </text>
          <text x="320" y="215" textAnchor="middle" className="hub-core-sub">
            PLAN · APPROVE · VERIFY
          </text>
          <rect x="273" y="229" width="94" height="19" rx="9" className="hub-signature-pill" />
          <text x="320" y="242" textAnchor="middle" className="hub-pill-text">
            SIGNED PLAN
          </text>
        </g>
        <circle cx="216" cy="142" r="5" className="hub-flow-dot dot-one" />
        <circle cx="420" cy="275" r="5" className="hub-flow-dot dot-two" />
      </svg>
      <div className="hub-visual-footer">
        <span>
          <Check size={14} /> Target-bound authorization
        </span>
        <span>
          <ShieldCheck size={14} /> Local checks decide
        </span>
        <span>
          <ArrowRight size={14} /> Recovery returned for review
        </span>
      </div>
    </div>
  );
}

export function KordexSignature() {
  const [active, setActive] = useState(0);
  const selected = letters[active];
  const selectAt = (next: number) => setActive((next + letters.length) % letters.length);

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, current: number) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      const next = (current + 1) % letters.length;
      selectAt(next);
      document.getElementById(`kordex-letter-tab-${next}`)?.focus();
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      const next = (current + letters.length - 1) % letters.length;
      selectAt(next);
      document.getElementById(`kordex-letter-tab-${next}`)?.focus();
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      const next = event.key === "Home" ? 0 : letters.length - 1;
      selectAt(next);
      document.getElementById(`kordex-letter-tab-${next}`)?.focus();
    }
  };

  return (
    <section
      className="kordex-signature"
      aria-labelledby="kordex-signature-title"
      aria-label="Six letters. One engineering philosophy."
    >
      <div className="shell">
        <div className="kordex-signature-heading">
          <span className="section-kicker">THE NAME IS THE ENGINEERING PHILOSOPHY</span>
          <h2 id="kordex-signature-title">Six letters. One engineering philosophy.</h2>
          <p>
            Kubernetes Orchestrated Reliable Delegation with Enforced e
            <span className="brand-x">X</span>ecution
          </p>
        </div>
        <div className="signature-experience">
          <div
            className="kordex-letter-tabs"
            role="tablist"
            aria-label="KORDEX engineering principles"
          >
            {letters.map((item, index) => (
              <button
                className={index === active ? "kordex-letter-tab is-active" : "kordex-letter-tab"}
                type="button"
                role="tab"
                id={`kordex-letter-tab-${index}`}
                aria-selected={index === active}
                aria-controls="kordex-letter-panel"
                tabIndex={index === active ? 0 : -1}
                onClick={() => selectAt(index)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
                key={item.letter}
              >
                <span className={item.letter === "X" ? "letter-mark is-x" : "letter-mark"}>
                  {item.letter}
                </span>
                <span className="letter-tab-copy">
                  <b>{item.word}</b>
                  <small>{item.line}</small>
                </span>
                <span className="letter-tab-index">0{index + 1}</span>
              </button>
            ))}
          </div>
          <div
            className="kordex-letter-panel"
            id="kordex-letter-panel"
            role="tabpanel"
            aria-labelledby={`kordex-letter-tab-${active}`}
            key={selected.letter}
          >
            <div className="signature-detail-copy">
              <span className="signature-detail-overline">
                PRINCIPLE {selected.letter === "X" ? "06" : `0${active + 1}`} <i /> KORDEX /{" "}
                {selected.word.toUpperCase()}
              </span>
              <h3>{selected.line}</h3>
              <p>{selected.detail}</p>
              <div className="signature-architecture-note">
                <span>IN THE ARCHITECTURE</span>
                <p>{selected.architecture}</p>
              </div>
            </div>
            <div className={`signature-diagram signature-diagram-${selected.letter.toLowerCase()}`}>
              <span className="signature-diagram-label">ILLUSTRATIVE SYSTEM MODEL</span>
              <LetterDiagram index={active} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BrandFilmPlayer() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");
  const playWithSound = async (restart = false) => {
    const player = video.current;
    if (!player) return;
    setError("");
    try {
      if (restart) player.currentTime = 0;
      player.muted = false;
      await player.play();
    } catch {
      setError("Playback could not start. Use the video controls to try again.");
    }
  };
  const pause = () => video.current?.pause();
  const fullscreen = async () => {
    const player = video.current;
    if (!player) return;
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await player.requestFullscreen();
    } catch {
      setError("Fullscreen is not available in this browser.");
    }
  };

  return (
    <figure className="brand-film-frame">
      <video
        ref={video}
        className="brand-film-video"
        controls
        playsInline
        preload="none"
        poster="/images/brand/kordex-hero-video-poster.webp"
        aria-label="KORDEX introduction: Kubernetes Orchestrated Reliable Delegation with Enforced eXecution"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() =>
          setError("The KORDEX introduction could not be loaded. Please retry shortly.")
        }
      >
        <source src="/videos/brand/KORDEX-intro.webm" type="video/webm" />
        Your browser does not support WebM video. Use the accompanying KORDEX artwork instead.
      </video>
      <div className="brand-film-controls" aria-label="Additional video controls">
        {playing ? (
          <button type="button" onClick={pause}>
            <Pause size={15} /> Pause
          </button>
        ) : (
          <button type="button" onClick={() => void playWithSound()}>
            <Play size={15} /> Play with sound
          </button>
        )}
        <button type="button" onClick={() => void playWithSound(true)}>
          <RotateCcw size={15} /> Replay
        </button>
        <button type="button" onClick={() => void fullscreen()}>
          <Maximize2 size={15} /> Fullscreen
        </button>
        <span>Volume is available in the player controls when the source includes audio.</span>
      </div>
      <figcaption>
        Owner-provided KORDEX introduction · playback is user controlled. Captions and a transcript
        were not supplied; this illustrative video is not connected to live infrastructure.
        {error && (
          <span className="brand-film-error" role="status">
            {error}
          </span>
        )}
      </figcaption>
    </figure>
  );
}

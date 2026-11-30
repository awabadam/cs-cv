/**
 * Schematics for the case studies, drawn like the rest of the site: rounded boxes on thin rules,
 * connectors that always curve, small labels. A few soft hues (--d-* in global.css, lighter in the
 * dark) tell the parts of a figure apart, one job each; the words stay in the page's ink.
 * Server-safe: plain SVG, no state, sized by viewBox and scaled by CSS.
 */

import type { JSX } from "react";

const SC = "var(--font-zalando), sans-serif";
const INK = "var(--fg)";
const FAINT = "var(--muted)";
const PAPER = "var(--bg)";
const LINE = "var(--muted)";
/* Corner radius in viewBox units, close to the site's --radius at the width the figures draw. */
const R = 12;
/* Round caps lengthen every dash, so the gaps are wide. */
const DASH = "2 5";
const ROUND = { strokeLinecap: "round", strokeLinejoin: "round" } as const;

/* Grey is the page's own; each hue has a rule (`line`), a wash (`tint`) and its full strength (`hue`). */
type Tone = "grey" | "blue" | "violet" | "green" | "amber" | "rose";
const TONES: Tone[] = ["grey", "blue", "violet", "green", "amber", "rose"];
const line = (t: Tone) => (t === "grey" ? LINE : `var(--d-${t}-line)`);
const tint = (t: Tone) => (t === "grey" ? PAPER : `var(--d-${t}-tint)`);
const hue = (t: Tone) => (t === "grey" ? INK : `var(--d-${t})`);

/* A soft S from one point to another, leaving and arriving level ("h") or upright ("v"). */
function curve(x1: number, y1: number, x2: number, y2: number, dir: "h" | "v" = "h") {
  if (dir === "h") {
    const mx = (x1 + x2) / 2;
    return `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
  }
  const my = (y1 + y2) / 2;
  return `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}`;
}

/* A shallow bow from one point to another, for points in line: positive bows to the left of the way
   it runs (up, for a line running right), negative to the right. */
function arc(x1: number, y1: number, x2: number, y2: number, bend = 0.2) {
  const cx = (x1 + x2) / 2 + (y2 - y1) * bend;
  const cy = (y1 + y2) / 2 - (x2 - x1) * bend;
  return `M${x1},${y1} Q${+cx.toFixed(1)},${+cy.toFixed(1)} ${x2},${y2}`;
}

/* A spoke from a hub to a point, bowed: it leaves from just under the hub's rim, so the whole bow shows. */
function spoke(cx: number, cy: number, r: number, x: number, y: number, bend = 0.2) {
  const l = Math.hypot(x - cx, y - cy);
  return arc(+(cx + ((x - cx) * r) / l).toFixed(1), +(cy + ((y - cy) * r) / l).toFixed(1), x, y, bend);
}

/* A closed outline through the points, each corner rounded off r along its edges. */
function roundedPoly(pts: [number, number][], r: number) {
  const toward = ([x, y]: [number, number], [tx, ty]: [number, number]) => {
    const l = Math.hypot(tx - x, ty - y);
    return `${+(x + ((tx - x) * r) / l).toFixed(1)},${+(y + ((ty - y) * r) / l).toFixed(1)}`;
  };
  return (
    pts
      .map((p, i) => {
        const prev = pts[(i + pts.length - 1) % pts.length];
        const next = pts[(i + 1) % pts.length];
        return `${i ? "L" : "M"}${toward(p, prev)} Q${p[0]},${p[1]} ${toward(p, next)}`;
      })
      .join(" ") + " Z"
  );
}

function Box({
  cx,
  cy,
  w = 168,
  h = 46,
  title,
  sub,
  dashed = false,
  tone = "grey",
}: {
  cx: number;
  cy: number;
  w?: number;
  h?: number;
  title: string;
  sub?: string;
  dashed?: boolean;
  tone?: Tone;
}) {
  return (
    <g>
      <rect
        x={cx - w / 2}
        y={cy - h / 2}
        width={w}
        height={h}
        rx={Math.min(R, h / 2)}
        fill={tint(tone)}
        stroke={line(tone)}
        strokeWidth="0.9"
        strokeDasharray={dashed ? DASH : undefined}
        {...ROUND}
      />
      <text
        x={cx}
        y={sub ? cy - 4 : cy + 1}
        textAnchor="middle"
        dominantBaseline="middle"
        fontFamily={SC}
        fontSize="13"
        letterSpacing="1"
        fill={INK}
      >
        {title}
      </text>
      {sub && (
        <text
          x={cx}
          y={cy + 12}
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily={SC}
          fontSize="9.5"
          letterSpacing="1.4"
          fill={FAINT}
        >
          {sub}
        </text>
      )}
    </g>
  );
}

/* One arrowhead per tone, `${id}-${tone}`, so a connector's head takes its colour. */
function ArrowDefs({ id }: { id: string }) {
  return (
    <defs>
      {TONES.map((t) => (
        <marker
          key={t}
          id={`${id}-${t}`}
          viewBox="0 0 10 10"
          refX="7.6"
          refY="5"
          markerWidth="9"
          markerHeight="9"
          markerUnits="userSpaceOnUse"
          orient="auto-start-reverse"
        >
          <path d="M2.4,1.6 L7.6,5 L2.4,8.4" fill="none" stroke={line(t)} strokeWidth="1.3" {...ROUND} />
        </marker>
      ))}
    </defs>
  );
}

function Diamond({
  cx,
  cy,
  w,
  h,
  title,
  sub,
  tone = "amber",
}: {
  cx: number;
  cy: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  tone?: Tone;
}) {
  return (
    <g>
      <path
        d={roundedPoly(
          [
            [cx, cy - h / 2],
            [cx + w / 2, cy],
            [cx, cy + h / 2],
            [cx - w / 2, cy],
          ],
          14
        )}
        fill={tint(tone)}
        stroke={line(tone)}
        strokeWidth="0.9"
        {...ROUND}
      />
      <text x={cx} y={sub ? cy - 4 : cy + 1} textAnchor="middle" dominantBaseline="middle" fontFamily={SC} fontSize="12" letterSpacing="0.8" fill={INK}>
        {title}
      </text>
      {sub && (
        <text x={cx} y={cy + 11} textAnchor="middle" dominantBaseline="middle" fontFamily={SC} fontSize="9" letterSpacing="1" fill={FAINT}>
          {sub}
        </text>
      )}
    </g>
  );
}

/* A small grey word beside a line: "yes", "no", a note. */
function Note({ x, y, children, anchor = "start" }: { x: number; y: number; children: string; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontFamily={SC} fontSize="9.5" letterSpacing="0.9" fill={FAINT}>
      {children}
    </text>
  );
}

/* A connector; `m` names the figure's ArrowDefs, and the head takes the line's tone. */
function Path({ d, m, tone = "grey", dashed = false }: { d: string; m?: string; tone?: Tone; dashed?: boolean }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={line(tone)}
      strokeWidth="1.1"
      strokeDasharray={dashed ? DASH : undefined}
      markerEnd={m ? `url(#${m}-${tone})` : undefined}
      {...ROUND}
    />
  );
}

/* Right in green, wrong in rose. */
function Tick({ x, y, ok }: { x: number; y: number; ok: boolean }) {
  return ok ? (
    <path d={`M${x - 3.5},${y} L${x - 1},${y + 3} L${x + 4},${y - 3.5}`} fill="none" stroke={hue("green")} strokeWidth="1.2" {...ROUND} />
  ) : (
    <path d={`M${x - 3},${y - 3} L${x + 3},${y + 3} M${x + 3},${y - 3} L${x - 3},${y + 3}`} fill="none" stroke={hue("rose")} strokeWidth="1.2" {...ROUND} />
  );
}

/* ── IV · Saphire Dent: what was built around one clinic ── */
function SaphireDentMap() {
  const nodes: [number, number, string, string, Tone][] = [
    [360, 52, "saphiredent.com", "flagship · 10 languages", "blue"],
    [612, 150, "landing pages", "one per campaign", "violet"],
    [585, 348, "lead pipeline", "fail-open into the CRM", "green"],
    [135, 348, "patient app", "Expo · React Native", "amber"],
    [108, 150, "open-day system", "print collateral", "rose"],
  ];
  return (
    <svg viewBox="0 0 720 430" role="img" aria-label="Diagram: the site, its landing pages, the lead pipeline into the CRM, the patient app and the open-day print system, arranged around one clinic">
      <title>What was built around one clinic</title>
      {/* The spokes all bow the same way, so the five turn around the clinic; the CRM is the clinic's own, so it hangs dashed. */}
      {nodes.map(([x, y, , , tone]) => (
        <Path key={`${x}-${y}`} d={spoke(360, 215, 80, x, y)} tone={tone} />
      ))}
      <Path d={spoke(360, 215, 80, 628, 252)} dashed />
      <circle cx="360" cy="215" r="88" fill="var(--panel)" />
      <circle cx="360" cy="215" r="72" fill={PAPER} stroke={LINE} strokeWidth="0.9" />
      <text x="360" y="210" textAnchor="middle" fontFamily={SC} fontSize="15" letterSpacing="1.4" fill={INK}>
        Saphire Dent
      </text>
      <text x="360" y="228" textAnchor="middle" fontFamily={SC} fontSize="9.5" letterSpacing="1.6" fill={FAINT}>
        one clinic · Istanbul
      </text>
      {nodes.map(([x, y, title, sub, tone]) => (
        <Box key={title} cx={x} cy={y} title={title} sub={sub} tone={tone} />
      ))}
      <Box cx={628} cy={252} w={130} h={38} title="Odoo CRM" dashed />
    </svg>
  );
}

/* ── I · Call coaching: the pipeline ──
   Sources in blue, the plumbing in violet, the model's stages in amber, what a person reads in green;
   each connector takes the colour of where it leaves. */
function CarePipeline() {
  const m = "cs-arrow-si";
  const arrow = (d: string, tone: Tone, dashed = false) => (
    <Path key={d} d={d} m={dashed ? undefined : m} tone={tone} dashed={dashed} />
  );
  return (
    <svg viewBox="0 0 760 336" role="img" aria-label="Diagram: calls and WhatsApp threads flow through a queued pipeline into coaching under each turn">
      <title>The call-coaching pipeline</title>
      <ArrowDefs id={m} />
      {arrow(curve(156, 62, 200, 94), "blue")}
      {arrow(curve(156, 134, 200, 110), "blue")}
      {arrow(arc(324, 102, 372, 102), "violet")}
      {arrow(arc(490, 102, 538, 102), "violet")}
      {arrow(curve(578, 128, 342, 186, "v"), "violet")}
      {arrow(curve(590, 128, 487, 186, "v"), "violet")}
      {arrow(curve(602, 128, 625, 186, "v"), "violet")}
      {arrow(curve(262, 128, 130, 190, "v"), "grey", true)}
      {arrow(curve(342, 234, 384, 266, "v"), "amber")}
      {arrow(curve(487, 234, 425, 266, "v"), "amber")}
      {arrow(curve(625, 234, 466, 266, "v"), "amber")}
      <Box cx={86} cy={62} w={140} h={44} title="calls" sub="clinic dialer" tone="blue" />
      <Box cx={86} cy={134} w={140} h={44} title="WhatsApp" sub="exported threads" tone="blue" />
      <Box cx={262} cy={102} w={124} h={52} title="ingest" sub="HMAC-signed" tone="violet" />
      <Box cx={431} cy={102} w={118} h={52} title="job queue" sub="retryable stages" tone="violet" />
      <Box cx={590} cy={102} w={104} h={52} title="worker" tone="violet" />
      <Box cx={116} cy={212} w={200} h={44} title="object storage" sub="audio · presigned URLs" dashed />
      <Box cx={342} cy={212} w={124} h={44} title="transcribe" sub="on demand" tone="amber" />
      <Box cx={487} cy={212} w={118} h={44} title="analyse" tone="amber" />
      <Box cx={625} cy={212} w={110} h={44} title="translate" tone="amber" />
      <Box cx={425} cy={294} w={300} h={48} title="coaching under the turn" sub="tied to the line it is about" tone="green" />
    </svg>
  );
}

/* ── I · Call coaching: what a call costs, and when ── */
function CareCostGate() {
  const m = "cs-arrow-cost";
  return (
    <svg viewBox="0 0 760 410" role="img" aria-label="Diagram: a signed webhook files each call without audio; it is processed automatically only inside the clinic's length range and under the spending limits, otherwise it waits for a person">
      <title>Filed for nothing, read on request</title>
      <ArrowDefs id={m} />
      <Path d={arc(156, 52, 194, 52)} m={m} tone="blue" />
      <Path d={arc(380, 52, 400, 52)} m={m} tone="violet" />
      <Path d={arc(288, 75, 288, 96)} tone="rose" dashed />
      <Note x={288} y={112} anchor="middle">unsigned or stale: refused</Note>
      <Path d={arc(500, 75, 500, 121)} m={m} tone="violet" />
      <Path d={arc(392, 160, 290, 160)} m={m} tone="amber" />
      <Note x={337} y={152} anchor="middle">no</Note>
      <Path d={arc(500, 198, 500, 232, -0.2)} m={m} tone="amber" />
      <Note x={510} y={219}>yes</Note>
      <Path d="M402,272 C318,272 272,250 272,187" m={m} tone="amber" />
      <Note x={300} y={232}>reached</Note>
      <Path d={arc(500, 310, 500, 344, -0.2)} m={m} tone="amber" />
      <Note x={510} y={332}>not yet</Note>
      <Path d="M200,183 C200,330 240,370 348,370" m={m} />
      <Note x={190} y={300} anchor="end">a person asks:</Note>
      <Note x={190} y={314} anchor="end">any call, any time</Note>
      <Box cx={86} cy={52} w={140} title="call ends" sub="clinic dialer" tone="blue" />
      <Box cx={288} cy={52} w={184} title="signed webhook" sub="HMAC · 5-minute window" tone="violet" />
      <Box cx={500} cy={52} w={196} title="filed" sub="who · when · how long · no audio" tone="violet" />
      <Diamond cx={500} cy={160} w={230} h={80} title="processed automatically?" sub="switch on · length in range" />
      <Box cx={200} cy={160} w={176} title="waits for a person" sub="filed, counted, on the board" />
      <Diamond cx={500} cy={272} w={210} h={80} title="spending limit reached?" sub="daily · monthly" />
      <Note x={618} y={255}>in the providers' own</Note>
      <Note x={618} y={269}>figures; a limit stops</Note>
      <Note x={618} y={283}>new automatic work,</Note>
      <Note x={618} y={297}>it is not a ceiling</Note>
      <Box cx={500} cy={370} w={300} h={48} title="the pipeline" sub="fetch · transcribe · analyse · translate" tone="green" />
    </svg>
  );
}

/* ── I · Call coaching: no quote, no claim ── */
function CareQuoteCheck() {
  const m = "cs-arrow-quote";
  return (
    <svg viewBox="0 0 760 330" role="img" aria-label="Diagram: every coaching claim must quote a line, the quote is checked against the transcript, and a claim whose quote is not there is dropped">
      <title>Every claim is checked against the transcript</title>
      <ArrowDefs id={m} />
      <Path d={arc(164, 62, 190, 62)} m={m} tone="blue" />
      <Path d={arc(366, 62, 393, 62)} m={m} tone="blue" />
      <Path d={arc(570, 62, 596, 62, -0.2)} m={m} tone="amber" />
      <Note x={586} y={54} anchor="middle">yes</Note>
      <Path d={arc(482, 100, 482, 138, -0.2)} m={m} tone="amber" />
      <Note x={492} y={124}>no</Note>
      <Box cx={92} cy={62} w={144} title="the analysis" sub="makes a claim" tone="blue" />
      <Box cx={278} cy={62} w={176} title="quotes a line" sub="the words it rests on" tone="blue" />
      <Diamond cx={482} cy={62} w={188} h={80} title="in the transcript?" sub="checked in code" />
      <Box cx={676} cy={62} w={152} title="shown" sub="under that turn" tone="green" />
      <Box cx={482} cy={162} w={200} title="dropped" sub="not shown · earns nothing" tone="rose" dashed />
      {/* An example: the quoted turn, and the note it earns. */}
      <rect x="20" y="216" width="400" height="62" rx={R} fill={tint("blue")} stroke={line("blue")} strokeWidth="0.9" />
      <text x="36" y="238" fontFamily={SC} fontSize="9" letterSpacing="1.6" fill={FAINT}>
        COORDINATOR · 02:14
      </text>
      <text x="36" y="261" fontFamily={SC} fontSize="12.5" letterSpacing="0.3" fill={INK}>
        “The full set comes to 2,400 euros.”
      </text>
      <line x1="36" y1="267" x2="262" y2="267" stroke={hue("blue")} strokeWidth="0.9" strokeLinecap="round" />
      <Path d={arc(420, 247, 452, 247)} dashed />
      <rect x="456" y="216" width="284" height="62" rx={R} fill={tint("green")} stroke={line("green")} strokeWidth="0.9" />
      <text x="472" y="238" fontFamily={SC} fontSize="9" letterSpacing="1.6" fill={FAINT}>
        COACHING · QUOTE FOUND
      </text>
      <text x="472" y="261" fontFamily={SC} fontSize="12.5" letterSpacing="0.3" fill={INK}>
        Price came before the plan.
      </text>
      <Note x={380} y={312} anchor="middle">the score rates how a call was handled, not whether the patient booked</Note>
    </svg>
  );
}

/* ── I · Call coaching: who spoke ── */
function CareSpeakers() {
  const turns = [
    ["Hello?", ""],
    ["Hi, this is Elif from the clinic,", "calling about your photos."],
    ["Yes, I sent them on Monday.", ""],
  ];
  const panel = (x: number, rule: string, head: string, tags: string[], ok: boolean) => (
    <g>
      <text x={x} y="26" fontFamily={SC} fontSize="9" letterSpacing="1.8" fill={FAINT}>
        {rule}
      </text>
      <text x={x} y="46" fontFamily={SC} fontSize="13" letterSpacing="0.6" fill={INK}>
        {head}
      </text>
      {turns.map(([a, b], i) => {
        const y = 70 + i * 58;
        return (
          <g key={a}>
            <rect x={x} y={y + 11} width="84" height="22" rx="11" fill={tint(ok ? "green" : "rose")} stroke={line(ok ? "green" : "rose")} strokeWidth="0.9" />
            <text x={x + 12} y={y + 22} dominantBaseline="middle" fontFamily={SC} fontSize="9" letterSpacing="1.4" fill={INK}>
              {tags[i]}
            </text>
            <Tick x={x + 72} y={y + 22} ok={ok} />
            <rect x={x + 96} y={y} width="252" height="44" rx={R} fill={PAPER} stroke={LINE} strokeWidth="0.9" />
            <text x={x + 110} y={b ? y + 18 : y + 23} dominantBaseline="middle" fontFamily={SC} fontSize="11.5" letterSpacing="0.3" fill={INK}>
              {a}
            </text>
            {b && (
              <text x={x + 110} y={y + 32} dominantBaseline="middle" fontFamily={SC} fontSize="11.5" letterSpacing="0.3" fill={INK}>
                {b}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
  const tally = (x: number, wrong: number, label: string) => (
    <g>
      {Array.from({ length: 7 }, (_, i) => {
        const tone: Tone = i < wrong ? "rose" : "green";
        return (
          <g key={i}>
            <circle cx={x + 10 + i * 30} cy="276" r="10" fill={tint(tone)} stroke={line(tone)} strokeWidth="0.9" />
            <Tick x={x + 10 + i * 30} y={276} ok={i >= wrong} />
          </g>
        );
      })}
      <Note x={x} y={308}>{label}</Note>
    </g>
  );
  return (
    <svg viewBox="0 0 760 350" role="img" aria-label="Diagram: on an outbound call the patient speaks first, so the first-voice rule labels every turn backwards; the rule that listens for the clinic's introduction labels them right, seven test calls out of seven">
      <title>Who spoke: two rules on the same outbound call</title>
      {panel(20, "THE FIRST RULE", "the first voice is the clinic", ["CLINIC", "PATIENT", "CLINIC"], false)}
      {panel(400, "THE RULE NOW", "the voice that says it is the clinic", ["PATIENT", "CLINIC", "PATIENT"], true)}
      <line x1="380" y1="14" x2="380" y2="314" stroke={LINE} strokeWidth="0.8" strokeDasharray={DASH} {...ROUND} />
      {tally(20, 5, "seven test recordings · five backwards")}
      {tally(400, 0, "seven test recordings · seven right")}
      <Note x={380} y={340} anchor="middle">listened for in each language · where two voices are heard as one, a person fixes who said what</Note>
    </svg>
  );
}

/* ── I · Call coaching: the rail, before and after the October redesign ──
   Each item leaves the old rail for its place in the new one, in the colour of the group it joins. */
function CareRail() {
  const m = "cs-arrow-rail";
  const before = ["Today", "Conversations", "Leads", "Team", "Analytics", "Oversight", "Accounts", "Upload", "Dialer agents"];
  const by = (i: number) => 84 + i * 36;
  const groups: [string, number, Tone, [string, string?][]][] = [
    ["WORK", 68, "blue", [["Home"], ["Conversations"], ["Patients"]]],
    ["COACHING", 178, "violet", [["Team"], ["My coaching", "new"], ["Insights"]]],
    ["CLINIC", 288, "green", [["Access log"]]],
  ];
  /* Where each old item lands: a y on the right and the colour of its group. */
  const moves: [number, number, Tone][] = [
    [0, 86, "blue"],
    [1, 114, "blue"],
    [2, 142, "blue"],
    [3, 196, "violet"],
    [4, 252, "violet"],
    [5, 306, "green"],
    [6, 368, "amber"],
    [8, 368, "amber"],
  ];
  return (
    <svg viewBox="0 0 760 440" role="img" aria-label="Diagram: the old rail of up to eight ungrouped items beside the new one, at most six items in three groups, Work, Coaching and Clinic, with Settings apart; each old item is drawn to where it went, and Upload becomes a task">
      <title>The rail, before and after</title>
      <ArrowDefs id={m} />
      <text x="20" y="28" fontFamily={SC} fontSize="9" letterSpacing="1.8" fill={FAINT}>
        BEFORE · 5 OCTOBER
      </text>
      <text x="20" y="48" fontFamily={SC} fontSize="13" letterSpacing="0.6" fill={INK}>
        up to eight items, no groups
      </text>
      <text x="500" y="28" fontFamily={SC} fontSize="9" letterSpacing="1.8" fill={FAINT}>
        AFTER · 6 OCTOBER
      </text>
      <text x="500" y="48" fontFamily={SC} fontSize="13" letterSpacing="0.6" fill={INK}>
        at most six, in three groups
      </text>
      {moves.map(([i, y, tone]) => (
        <Path key={i} d={curve(204, by(i), 494, y)} m={m} tone={tone} />
      ))}
      {before.map((b, i) => (
        <g key={b}>
          <rect x="20" y={by(i) - 13} width="180" height="26" rx="13" fill={PAPER} stroke={LINE} strokeWidth="0.9" strokeDasharray={b === "Upload" ? DASH : undefined} {...ROUND} />
          <text x="34" y={by(i) + 1} dominantBaseline="middle" fontFamily={SC} fontSize="11.5" letterSpacing="0.4" fill={INK}>
            {b}
          </text>
        </g>
      ))}
      <Note x={190} y={by(7) + 3.5} anchor="end">becomes a task</Note>
      {groups.map(([label, y0, tone, items]) => (
        <g key={label}>
          <text x="500" y={y0} fontFamily={SC} fontSize="9" letterSpacing="1.8" fill={FAINT}>
            {label}
          </text>
          {items.map(([name, tag], k) => {
            const y = y0 + 18 + k * 28;
            return (
              <g key={name}>
                <rect x="500" y={y - 12} width="240" height="24" rx="12" fill={tint(tone)} stroke={line(tone)} strokeWidth="0.9" />
                <text x="514" y={y + 1} dominantBaseline="middle" fontFamily={SC} fontSize="11.5" letterSpacing="0.4" fill={INK}>
                  {name}
                </text>
                {tag && <Note x={726} y={y + 4} anchor="end">{tag}</Note>}
              </g>
            );
          })}
        </g>
      ))}
      <text x="500" y="334" fontFamily={SC} fontSize="9" letterSpacing="1.8" fill={FAINT}>
        SETTINGS · APART FROM THE WORK
      </text>
      <rect x="500" y="344" width="240" height="48" rx={R} fill={tint("amber")} stroke={line("amber")} strokeWidth="0.9" />
      <text x="514" y="363" fontFamily={SC} fontSize="10.5" letterSpacing="0.4" fill={INK}>
        Preferences · People · Dialer lines
      </text>
      <text x="514" y="380" fontFamily={SC} fontSize="10.5" letterSpacing="0.4" fill={INK}>
        Scoring · Operations
      </text>
      <Note x={380} y={428} anchor="middle">nine of fifteen routes had shared one stock layout · every renamed route keeps a permanent redirect</Note>
    </svg>
  );
}

/* ── I · Call coaching: the call page, in reading order ──
   Coaching in amber, what the coordinator does next in green, the conversation in blue, the machinery in violet. */
function CareOrder() {
  const m = "cs-arrow-order";
  const block = (y: number, h: number, tone: Tone, n: string, label: string) => (
    <g key={label}>
      <rect x="32" y={y} width="186" height={h} rx="8" fill={tint(tone)} stroke={line(tone)} strokeWidth="0.9" />
      <text x="44" y={y + 17} dominantBaseline="middle" fontFamily={SC} fontSize="10.5" letterSpacing="0.4" fill={INK}>
        {`${n} · ${label}`}
      </text>
    </g>
  );
  const panel = (x: number, y: number, w: number, h: number, tone: Tone, title: string, sub?: string) => (
    <g key={title}>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={tint(tone)} stroke={line(tone)} strokeWidth="0.9" />
      <text x={x + 10} y={y + 18} fontFamily={SC} fontSize="11" letterSpacing="0.4" fill={INK}>
        {title}
      </text>
      {sub && (
        <text x={x + 10} y={y + 33} fontFamily={SC} fontSize="9" letterSpacing="0.8" fill={FAINT}>
          {sub}
        </text>
      )}
    </g>
  );
  /* The transcript as a message log: the patient on one side, the coordinator on the other. */
  const bubble = (y: number, right: boolean, w: number) => (
    <g key={y}>
      <rect x={right ? 594 - w : 438} y={y} width={w} height="24" rx="10" fill={right ? tint("blue") : PAPER} stroke={line(right ? "blue" : "grey")} strokeWidth="0.8" />
      <rect x={(right ? 594 - w : 438) + 10} y={y + 10} width={w - 30} height="3" rx="1.5" fill={INK} opacity="0.5" />
    </g>
  );
  return (
    <svg viewBox="0 0 760 432" role="img" aria-label="Diagram: the old call page as one long column, coaching and the next step at the bottom under a header, a processing form and a grade sheet; the new page in three columns, the brief and coaching, the transcript as a message log with a note under one turn, and the next step, with the audio pinned above">
      <title>The call page, in reading order</title>
      <ArrowDefs id={m} />
      <text x="20" y="28" fontFamily={SC} fontSize="9" letterSpacing="1.8" fill={FAINT}>
        BEFORE
      </text>
      <text x="20" y="48" fontFamily={SC} fontSize="13" letterSpacing="0.6" fill={INK}>
        one long column
      </text>
      <text x="276" y="28" fontFamily={SC} fontSize="9" letterSpacing="1.8" fill={FAINT}>
        AFTER · NOVEMBER
      </text>
      <text x="276" y="48" fontFamily={SC} fontSize="13" letterSpacing="0.6" fill={INK}>
        three columns, the transcript in the first view
      </text>
      <rect x="20" y="62" width="210" height="326" rx={R} fill={PAPER} stroke={LINE} strokeWidth="0.9" />
      {block(74, 34, "grey", "1", "header, seven facts")}
      {block(114, 34, "violet", "2", "processing form")}
      {block(154, 34, "violet", "3", "grade sheet")}
      {block(194, 34, "grey", "4", "summary")}
      <rect x="32" y="234" width="186" height="100" rx="8" fill={tint("blue")} stroke={line("blue")} strokeWidth="0.9" />
      <text x="44" y="251" dominantBaseline="middle" fontFamily={SC} fontSize="10.5" letterSpacing="0.4" fill={INK}>
        5 · transcript
      </text>
      {[266, 282, 298, 314].map((y, i) => (
        <rect key={y} x="44" y={y} width={[104, 120, 92, 112][i]} height="3" rx="1.5" fill={INK} opacity="0.45" />
      ))}
      {/* The coaching, in a narrow column beside it. */}
      <rect x="176" y="262" width="34" height="62" rx="6" fill={tint("amber")} stroke={line("amber")} strokeWidth="0.8" />
      {block(340, 36, "green", "6", "draft email, last")}
      <Note x={20} y={406}>about 4,850 px long</Note>
      <Note x={20} y={420}>coaching about 180 px wide</Note>
      <Path d={arc(240, 225, 266, 225)} m={m} />
      <rect x="276" y="62" width="464" height="326" rx={R} fill={PAPER} stroke={LINE} strokeWidth="0.9" />
      {/* Pinned audio, with the coached moments marked on its track. */}
      <rect x="288" y="74" width="440" height="24" rx="12" fill={PAPER} stroke={LINE} strokeWidth="0.9" />
      <line x1="318" y1="86" x2="716" y2="86" stroke={LINE} strokeWidth="1" strokeLinecap="round" />
      <circle cx="302" cy="86" r="5" fill={INK} opacity="0.7" />
      {[372, 455, 590, 662].map((x) => (
        <circle key={x} cx={x} cy="86" r="3.5" fill={hue("amber")} />
      ))}
      {panel(288, 110, 136, 62, "grey", "Brief", "summary · keep · change")}
      {panel(288, 180, 136, 196, "amber", "Coaching", "for this call")}
      {[226, 280, 334].map((y) => (
        <g key={y}>
          <rect x="300" y={y} width="40" height="3.5" rx="1.75" fill={hue("amber")} opacity="0.85" />
          <rect x="300" y={y + 11} width="104" height="3" rx="1.5" fill={INK} opacity="0.4" />
          <rect x="300" y={y + 20} width="84" height="3" rx="1.5" fill={INK} opacity="0.4" />
        </g>
      ))}
      {bubble(110, false, 120)}
      {bubble(142, true, 128)}
      {/* The note, under the turn it is about; "say instead" is the largest line. */}
      <rect x="450" y="172" width="144" height="58" rx="8" fill={tint("amber")} stroke={line("amber")} strokeWidth="0.9" />
      <text x="460" y="187" fontFamily={SC} fontSize="8.5" letterSpacing="1.4" fill={FAINT}>
        SAY INSTEAD
      </text>
      <rect x="460" y="196" width="118" height="6" rx="3" fill={hue("amber")} opacity="0.85" />
      <rect x="460" y="208" width="88" height="6" rx="3" fill={hue("amber")} opacity="0.85" />
      <rect x="460" y="220" width="70" height="3" rx="1.5" fill={INK} opacity="0.4" />
      {bubble(240, false, 112)}
      {bubble(272, true, 136)}
      {bubble(304, false, 96)}
      {bubble(336, true, 118)}
      {panel(606, 110, 122, 62, "green", "Next step", "with its due date")}
      {panel(606, 180, 122, 62, "grey", "How it was", "handled · six scores")}
      {panel(606, 250, 122, 62, "grey", "Patient", "the file, one click")}
      <Note x={276} y={406}>notes sit under their turn, closed until opened</Note>
      <Note x={276} y={420}>three columns from 1,280 px · mirrored in Arabic</Note>
    </svg>
  );
}

/* ── I · Call coaching: where each role lands ── */
function CareHomes() {
  const m = "cs-arrow-homes";
  const rows: [string, string, string, string, string, boolean][] = [
    ["Coordinator", "the full call register", "with a pipeline scoreboard", "My day", "call back · new analyses · gone quiet", false],
    ["Team lead, manager", "the Today board", "the assistant, the queues beside it", "one work list", "each patient once, every reason a tag", false],
    ["CEO, assistant", "the Today board", "the same board as the managers", "the business, not the queue", "the week against the last · Ask", false],
    ["Marketing", "“There is no view", "for your role yet”", "Insights", "what patients ask, never who asked", true],
    ["Administrator", "Preferences", "their own settings", "People", "who holds which role", false],
  ];
  const cell = (x: number, y: number, w: number, tone: Tone, a: string, b: string, dashed = false) => (
    <g>
      <rect x={x} y={y - 22} width={w} height="44" rx={R} fill={tint(tone)} stroke={line(tone)} strokeWidth="0.9" strokeDasharray={dashed ? DASH : undefined} {...ROUND} />
      <text x={x + 14} y={y - 4} dominantBaseline="middle" fontFamily={SC} fontSize="11.5" letterSpacing="0.4" fill={INK}>
        {a}
      </text>
      <text x={x + 14} y={y + 11} dominantBaseline="middle" fontFamily={SC} fontSize="9.5" letterSpacing="0.8" fill={FAINT}>
        {b}
      </text>
    </g>
  );
  return (
    <svg viewBox="0 0 760 380" role="img" aria-label="Diagram: where each role landed before the redesign and where it lands now; the coordinator moves from the full call register to their own day, managers to one work list, the CEO to the business, marketing from a page saying there is no view for their role to Insights, and the administrator from Preferences to People">
      <title>Where each role lands</title>
      <ArrowDefs id={m} />
      <text x="20" y="28" fontFamily={SC} fontSize="9" letterSpacing="1.8" fill={FAINT}>
        ROLE
      </text>
      <text x="158" y="28" fontFamily={SC} fontSize="9" letterSpacing="1.8" fill={FAINT}>
        LANDED ON, 5 OCTOBER
      </text>
      <text x="470" y="28" fontFamily={SC} fontSize="9" letterSpacing="1.8" fill={FAINT}>
        LANDS ON NOW
      </text>
      {rows.map(([role, a, b, c, d, gap], i) => {
        const y = 70 + i * 64;
        return (
          <g key={role}>
            <text x="20" y={y + 1} dominantBaseline="middle" fontFamily={SC} fontSize="12" letterSpacing="0.4" fill={INK}>
              {role}
            </text>
            {cell(158, y, 262, gap ? "rose" : "grey", a, b, gap)}
            <Path d={arc(424, y, 464, y)} m={m} tone="green" />
            {cell(470, y, 270, "green", c, d)}
          </g>
        );
      })}
      <Note x={380} y={370} anchor="middle">the screens show invented patients · bookings and revenue are left out because the app does not record them</Note>
    </svg>
  );
}

/* ── I · Call coaching: access by area and reach ── */
type Cell = "" | "own" | "team" | "all" | "set";
function CareAccess() {
  const areas = [
    "calls", "moving calls", "patients", "coaching", "insights", "activity log",
    "assistant", "people", "dialer", "scoring", "operations", "access",
  ];
  const T: Cell[] = ["team", "team", "team", "team", "team", "team", "team", "team", "", "", "", ""];
  const roles: [string, Cell[]][] = [
    ["Sales", ["own", "", "own", "own", "", "", "", "", "", "", "", ""]],
    ["Team Leader", ["team", "team", "team", "team", "team", "", "team", "", "", "", "", ""]],
    ["Clinic Manager", T],
    ["Sales Manager", T],
    ["Marketing", ["", "", "", "", "all", "", "", "", "", "", "", ""]],
    ["Marketing Manager", ["", "", "", "", "all", "", "", "", "", "", "", ""]],
    ["CEO", ["all", "all", "all", "all", "all", "all", "all", "all", "", "set", "", "set"]],
    ["Executive Assistant", ["all", "", "all", "all", "all", "all", "all", "all", "", "", "", ""]],
    ["Administrator", ["", "", "", "", "", "", "", "all", "all", "set", "set", "set"]],
  ];
  const x0 = 196;
  const dx = 46;
  /* Each reach in its own hue, widening from blue to green; a clinic-wide setting in amber. */
  const reach: Record<Cell, Tone> = { "": "grey", own: "blue", team: "violet", all: "green", set: "amber" };
  const glyph = (c: Cell, x: number, y: number) => {
    const ink = hue(reach[c]);
    if (c === "") return <line x1={x - 3} y1={y} x2={x + 3} y2={y} stroke={FAINT} strokeWidth="0.9" strokeLinecap="round" />;
    if (c === "set") return <rect x={x - 4} y={y - 4} width="8" height="8" rx="2" fill={ink} />;
    return (
      <g>
        <circle cx={x} cy={y} r="2.6" fill={ink} />
        {c !== "own" && <circle cx={x} cy={y} r="6.5" fill="none" stroke={ink} strokeWidth="0.8" />}
        {c === "all" && <circle cx={x} cy={y} r="10.5" fill="none" stroke={ink} strokeWidth="0.8" />}
      </g>
    );
  };
  const legend: [Cell, string, number][] = [
    ["own", "their own", 26],
    ["team", "everyone below them", 132],
    ["all", "everyone", 302],
    ["set", "clinic-wide setting", 432],
    ["", "none", 600],
  ];
  return (
    <svg viewBox="0 0 760 450" role="img" aria-label="Diagram: a table of nine built-in roles against twelve areas, each cell showing whether the role reaches its own data, its team's, everyone's, or nothing">
      <title>Access by area and reach</title>
      {areas.map((a, i) => (
        <text key={a} x={x0 + i * dx - 2} y="96" transform={`rotate(-40 ${x0 + i * dx - 2} 96)`} fontFamily={SC} fontSize="10" letterSpacing="0.8" fill={INK}>
          {a}
        </text>
      ))}
      <line x1={x0 + 8.5 * dx} y1="104" x2={x0 + 8.5 * dx} y2="384" stroke={LINE} strokeWidth="0.8" strokeDasharray={DASH} {...ROUND} />
      {roles.map(([r, cells], j) => {
        const y = 122 + j * 30;
        return (
          <g key={r}>
            <line x1="20" y1={y + 15} x2="740" y2={y + 15} stroke="var(--line)" strokeWidth="1" />
            <text x="20" y={y} dominantBaseline="middle" fontFamily={SC} fontSize="11.5" letterSpacing="0.4" fill={INK}>
              {r}
            </text>
            {cells.map((c, i) => (
              <g key={i}>{glyph(c, x0 + i * dx, y)}</g>
            ))}
          </g>
        );
      })}
      {legend.map(([c, label, x]) => (
        <g key={label}>
          {glyph(c, x, 406)}
          <Note x={x + 18} y={409}>{label}</Note>
        </g>
      ))}
      <Note x={20} y={438}>The administrator holds no clinical area. Every call, recording and patient file opened goes into the access log.</Note>
    </svg>
  );
}

/* ── I · Call coaching: three colours, three jobs ──
   This one is about the product's colours, so it draws in its own blue and brass rather than the
   diagrams' hues, close to the app's and fixed in both themes. */
function CareColours() {
  const BLUE = "#1a3263";
  const BRASS = "#86682a";
  const BRASS_TINT = "#f6f0e3";
  /* The transcript as a message log: the patient on the left in grey, the coordinator on the right, filled. */
  const turn = (y: number, right: boolean, i: number) => {
    const x = right ? 204 : 136;
    const ink = right ? "#ffffff" : INK;
    return (
      <g key={y}>
        <rect x={x} y={y} width="300" height="38" rx="10" fill={right ? BLUE : "var(--line)"} />
        <rect x={x + 12} y={y + 9} width={right ? 62 : 40} height="3.5" rx="1.75" fill={ink} opacity={right ? 0.6 : 0.35} />
        <rect x={x + 12} y={y + 19} width={i % 2 ? 236 : 208} height="3" rx="1.5" fill={ink} opacity={right ? 0.85 : 0.55} />
        <rect x={x + 12} y={y + 27} width={i % 2 ? 150 : 184} height="3" rx="1.5" fill={ink} opacity={right ? 0.85 : 0.55} />
      </g>
    );
  };
  const key = (y: number, fill: string, stroke: string, title: string, ...sub: string[]) => (
    <g>
      <rect x="560" y={y - 11} width="18" height="18" rx="6" fill={fill} stroke={stroke} strokeWidth="0.9" />
      <text x="590" y={y - 2} fontFamily={SC} fontSize="13" letterSpacing="0.8" fill={INK}>
        {title}
      </text>
      {sub.map((t, i) => (
        <text key={t} x="590" y={y + 13 + i * 13} fontFamily={SC} fontSize="9.5" letterSpacing="1.2" fill={FAINT}>
          {t}
        </text>
      ))}
    </g>
  );
  return (
    <svg viewBox="0 0 760 380" role="img" aria-label="Diagram: the call page drawn in outline, deep blue on the sidebar, the main button and the clinic’s side of the call, the patient’s side in grey, and brass only on the coaching note under its turn">
      <title>Three colours, three jobs</title>
      <rect x="20" y="20" width="500" height="320" rx={R} fill={PAPER} stroke={LINE} strokeWidth="0.9" />
      {/* Sidebar: structure. */}
      <path d="M32,20 H116 V340 H32 A12,12 0 0 1 20,328 V32 A12,12 0 0 1 32,20 Z" fill={BLUE} />
      <rect x="28" y="70" width="80" height="16" rx="6" fill="#ffffff" opacity="0.14" />
      {[46, 78, 102, 126, 166, 190].map((y) => (
        <rect key={y} x="36" y={y} width={y === 46 ? 46 : 52} height="3.5" rx="1.75" fill="#ffffff" opacity={y === 46 ? 0.9 : 0.6} />
      ))}
      {/* Header: the title, a line of summary, the one action. */}
      <rect x="136" y="38" width="150" height="8" rx="4" fill={INK} opacity="0.85" />
      <rect x="136" y="56" width="250" height="3.5" rx="1.75" fill={FAINT} />
      <rect x="438" y="32" width="66" height="24" rx="12" fill={BLUE} />
      <rect x="454" y="42.5" width="34" height="3" rx="1.5" fill="#ffffff" />
      {turn(78, false, 0)}
      {turn(126, true, 1)}
      {/* The coaching note, under the turn it is about; the line to say instead is the heaviest. */}
      <rect x="224" y="172" width="280" height="52" rx="9" fill={BRASS_TINT} stroke={BRASS} strokeWidth="0.9" />
      <rect x="236" y="182" width="52" height="3.5" rx="1.75" fill={BRASS} />
      <rect x="236" y="194" width="212" height="7" rx="3.5" fill={BRASS} opacity="0.85" />
      <rect x="236" y="209" width="150" height="3" rx="1.5" fill={BRASS} opacity="0.5" />
      {turn(234, false, 2)}
      {turn(282, true, 3)}
      <path d={curve(552, 62, 508, 46)} fill="none" stroke={FAINT} strokeWidth="0.7" strokeLinecap="round" />
      <path d={curve(552, 186, 508, 198)} fill="none" stroke={FAINT} strokeWidth="0.7" strokeLinecap="round" />
      <path d={curve(552, 300, 438, 253)} fill="none" stroke={FAINT} strokeWidth="0.7" strokeLinecap="round" />
      {key(66, BLUE, BLUE, "deep blue", "structure and action,", "the clinic’s side")}
      {key(190, BRASS_TINT, BRASS, "brass", "coaching, and nothing else")}
      {key(304, "var(--line)", "var(--line)", "grey", "the patient’s side")}
      <Note x={20} y={368}>set in IBM Plex · red is kept for what needs acting on now</Note>
    </svg>
  );
}

/* ── II · Vuedent: the sidebar, organised by job ──
   Three states of the app's navigation; each item is drawn to where it went, in the colour of who does that work. */
function VuedentNav() {
  const m = "cs-arrow-vd";
  const pill = (x: number, y: number, label: string, tone: Tone = "grey", dashed = false) => (
    <g key={`${x}-${label}`}>
      <rect x={x} y={y - 13} width="180" height="26" rx="13" fill={tint(tone)} stroke={line(tone)} strokeWidth="0.9" strokeDasharray={dashed ? DASH : undefined} {...ROUND} />
      <text x={x + 14} y={y + 1} dominantBaseline="middle" fontFamily={SC} fontSize="11.5" letterSpacing="0.4" fill={INK}>
        {label}
      </text>
    </g>
  );
  const head = (x: number, a: string, b: string) => (
    <g>
      <text x={x} y="28" fontFamily={SC} fontSize="9" letterSpacing="1.8" fill={FAINT}>
        {a}
      </text>
      <text x={x} y="48" fontFamily={SC} fontSize="13" letterSpacing="0.6" fill={INK}>
        {b}
      </text>
    </g>
  );
  const group = (x: number, y: number, label: string) => (
    <text x={x} y={y} fontFamily={SC} fontSize="9" letterSpacing="1.8" fill={FAINT}>
      {label}
    </text>
  );
  const A = 20, B = 290, C = 560;
  const before = ["Dashboard", "Schedule", "Patients", "Diagnosis", "Imaging", "Invoicing", "Recalls"];
  const by = (i: number) => 92 + i * 34;
  /* Before → August, then August → now: [from y, to y, tone]. */
  const first: [number, number, Tone][] = [
    [by(0), 92, "grey"],
    [by(1), 126, "green"],
    [by(2), 160, "green"],
    [by(3), 300, "violet"],
    [by(4), 300, "violet"],
    [by(5), 194, "amber"],
    [by(6), 246, "amber"],
  ];
  const second: [number, number, Tone][] = [
    [92, 92, "grey"],
    [126, 144, "green"],
    [160, 178, "green"],
    [300, 212, "green"],
    [246, 264, "amber"],
    [194, 298, "amber"],
  ];
  return (
    <svg viewBox="0 0 760 380" role="img" aria-label="Diagram: the app's sidebar in three states; seven items, one per area, cut in August to Dashboard, Schedule, Patients and Billing plus Recalls, with diagnosis and imaging moved into each patient's case; then grouped into Care, with Schedule, Patients and Diagnosis, and Front desk, with Recalls and Invoices">
      <title>The sidebar, organised by job</title>
      <ArrowDefs id={m} />
      {head(A, "BEFORE", "seven, one per area")}
      {head(B, "3 AUGUST 2026", "four, plus Recalls")}
      {head(C, "NOW", "grouped by who does it")}
      {first.map(([y1, y2, tone], i) => (
        <Path key={`a${i}`} d={curve(A + 184, y1, B - 4, y2)} m={m} tone={tone} />
      ))}
      {second.map(([y1, y2, tone], i) => (
        <Path key={`b${i}`} d={curve(B + 184, y1, C - 4, y2)} m={m} tone={tone} />
      ))}
      {before.map((b, i) => pill(A, by(i), b))}
      {pill(B, 92, "Dashboard")}
      {pill(B, 126, "Schedule", "green")}
      {pill(B, 160, "Patients", "green")}
      {pill(B, 194, "Billing", "amber")}
      {pill(B, 246, "Recalls", "amber")}
      <Note x={B} y={226}>below the four</Note>
      {pill(B, 300, "inside each patient’s case", "violet", true)}
      {pill(C, 92, "Dashboard")}
      {group(C, 126, "CARE")}
      {pill(C, 144, "Schedule", "green")}
      {pill(C, 178, "Patients", "green")}
      {pill(C, 212, "Diagnosis", "green")}
      {group(C, 246, "FRONT DESK")}
      {pill(C, 264, "Recalls", "amber")}
      {pill(C, 298, "Invoices", "amber")}
      <Note x={20} y={348}>Billing splits in two: the clinic’s invoices stay here, Vuedent’s own subscription moves to the user menu.</Note>
      <Note x={20} y={366}>A visit has one primary action, Chart this visit · a phone gets the same places in a bottom bar, with + for anything new.</Note>
    </svg>
  );
}

/* ── VI · Jouvence: the page the ads land on ──
   The link names the treatment, so the form asks only what it still lacks; whatever happens to the send,
   the visitor ends up in WhatsApp. */
function JouvenceForm() {
  const m = "cs-arrow-jv";
  const pill = (y: number, label: string, tone: Tone = "grey", dashed = false) => (
    <g key={label}>
      <rect x="20" y={y - 13} width="180" height="26" rx="13" fill={tint(tone)} stroke={line(tone)} strokeWidth="0.9" strokeDasharray={dashed ? DASH : undefined} {...ROUND} />
      <text x="34" y={y + 1} dominantBaseline="middle" fontFamily={SC} fontSize="11.5" letterSpacing="0.4" fill={INK}>
        {label}
      </text>
    </g>
  );
  const head = (x: number, a: string, b: string) => (
    <g>
      <text x={x} y="28" fontFamily={SC} fontSize="9" letterSpacing="1.8" fill={FAINT}>
        {a}
      </text>
      <text x={x} y="48" fontFamily={SC} fontSize="13" letterSpacing="0.6" fill={INK}>
        {b}
      </text>
    </g>
  );
  return (
    <svg viewBox="0 0 760 340" role="img" aria-label="Diagram: an ad link that names the treatment, smile, implants or hair, leads to a form of two questions, name and WhatsApp number; a link without one adds a treatment picker first. Once sent, the lead is emailed to the clinic after the reply, a thank-you shows for 900 milliseconds, and WhatsApp opens with the message already written; if the send fails, WhatsApp opens anyway">
      <title>The page the ads land on</title>
      <ArrowDefs id={m} />
      {head(20, "THE AD LINK", "names the treatment")}
      {head(250, "THE FORM", "asks only what it lacks")}
      {head(560, "AFTER SENDING", "WhatsApp, either way")}
      {[96, 130, 164].map((y) => (
        <Path key={y} d={curve(204, y, 246, 134)} m={m} tone="blue" />
      ))}
      <Path d={curve(204, 222, 246, 222)} m={m} />
      <Path d={curve(434, 134, 466, 178)} tone="green" />
      <Path d={curve(434, 222, 466, 178)} />
      <Path d={curve(544, 178, 556, 100)} m={m} tone="green" />
      <Path d={curve(650, 123, 650, 155, "v")} m={m} />
      <Path d={curve(650, 201, 650, 233, "v")} m={m} tone="green" />
      <Path d={curve(505, 193, 556, 256)} m={m} tone="green" dashed />
      {pill(96, "?treatment=smile", "blue")}
      {pill(130, "?treatment=implants", "blue")}
      {pill(164, "?treatment=hair", "blue")}
      {pill(222, "no treatment named", "grey", true)}
      <Note x={20} y={262}>each ad set gets its own</Note>
      <Note x={20} y={276}>headline and gallery</Note>
      <Box cx={340} cy={134} w={188} h={52} title="two questions" sub="name · WhatsApp number" tone="green" />
      <Box cx={340} cy={222} w={188} h={52} title="three questions" sub="the treatment, then the two" />
      <Box cx={505} cy={178} w={78} h={30} title="send" />
      <Box cx={650} cy={100} w={184} h={46} title="to the clinic" sub="emailed after the reply" />
      <Box cx={650} cy={178} w={184} h={46} title="thank you" sub="shown for 900 ms" />
      <Box cx={650} cy={256} w={184} h={46} title="WhatsApp opens" sub="the message already written" tone="green" />
      <Note x={498} y={244} anchor="end">if the send fails</Note>
      <Note x={20} y={314}>a wrong field takes the focus · numbers kept in international form, left to right in Arabic too</Note>
      <Note x={20} y={330}>the page is for ads only and kept out of search</Note>
    </svg>
  );
}

/* ── V · awab.design: the website check ──
   Six steps in reading order, wrapping once; the scan suggests and the visitor decides. */
function AwabCheck() {
  const m = "cs-arrow-aw";
  const X = [130, 380, 630];
  const steps: [number, number, string, string, Tone][] = [
    [0, 100, "your email", "first, and kept as a lead", "blue"],
    [1, 100, "a scan", "home page and phone speed", "violet"],
    [2, 100, "the review", "7 of 10 answers suggested", "violet"],
    [0, 222, "the questions", "10 after a scan, 17 without", "blue"],
    [1, 222, "the score", "out of 100, four bands", "green"],
    [2, 222, "three fixes", "the lowest answers, in order", "green"],
  ];
  return (
    <svg viewBox="0 0 760 330" role="img" aria-label="Diagram: the website check in six steps; the email first, kept as a lead; a scan of the home page and its speed on a phone; a review where the scan suggests seven of ten answers; the questions, ten after a scan or seventeen without; a score out of 100 in four bands; and the three fixes from the lowest answers, in order. The server works the score out again and grades the lead, unseen">
      <title>The website check</title>
      <ArrowDefs id={m} />
      <text x="20" y="28" fontFamily={SC} fontSize="9" letterSpacing="1.8" fill={FAINT}>
        THE WEBSITE CHECK
      </text>
      <text x="20" y="48" fontFamily={SC} fontSize="13" letterSpacing="0.6" fill={INK}>
        an International Patient Readiness Score
      </text>
      <Path d={curve(242, 100, 266, 100)} m={m} tone="blue" />
      <Path d={curve(492, 100, 516, 100)} m={m} tone="violet" />
      <Path d={curve(630, 128, 130, 192, "v")} m={m} tone="violet" />
      <Path d={curve(242, 222, 266, 222)} m={m} tone="blue" />
      <Path d={curve(492, 222, 516, 222)} m={m} tone="green" />
      {steps.map(([c, y, title, sub, tone]) => (
        <Box key={title} cx={X[c]} cy={y} w={220} h={52} title={title} sub={sub} tone={tone} />
      ))}
      <Note x={20} y={290}>The scan suggests and the visitor decides: any answer can be changed, and three are never guessed.</Note>
      <Note x={20} y={308}>On the server, unseen: the score is worked out again, and the lead graded hot, warm or cold.</Note>
    </svg>
  );
}

const diagrams: Record<string, () => JSX.Element> = {
  "saphire-dent": SaphireDentMap,
  "call-coaching": CarePipeline,
  "call-coaching/cost": CareCostGate,
  "call-coaching/quotes": CareQuoteCheck,
  "call-coaching/speakers": CareSpeakers,
  "call-coaching/rail": CareRail,
  "call-coaching/order": CareOrder,
  "call-coaching/homes": CareHomes,
  "call-coaching/access": CareAccess,
  "call-coaching/colours": CareColours,
  "vuedent": VuedentNav,
  "jouvence": JouvenceForm,
  "awab-design": AwabCheck,
};

/* A study's own diagram by its slug alone; the others by slug and id. */
export default function CaseStudyDiagram({ slug, id }: { slug: string; id?: string }) {
  const Diagram = diagrams[id ? `${slug}/${id}` : slug];
  return Diagram ? <Diagram /> : null;
}

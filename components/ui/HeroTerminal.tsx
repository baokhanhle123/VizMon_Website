"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
// Imported directly rather than through `@/components/ui`, which re-exports
// this file: going through the barrel would make the module graph a cycle.
import FocalImage from "./FocalImage";
import { PauseIcon, PlayIcon, ReplayIcon } from "./icons";
import { HERO_CASES } from "@/constants";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/utils";
import type { HeroCase } from "@/constants";

/** Milliseconds per character while the question types in. */
const TYPE_INTERVAL = 22;
/** Pause after the question completes, before the verdict resolves. */
const CLASSIFY_DELAY = 480;
/** How long the opening case is held before the one automatic transition. */
const FIRST_HOLD = 2600;
/** How long a resolved case is held before the next one begins. */
const HOLD = 4800;
/**
 * Cases played without being asked.
 *
 * Two, because two is the argument. `HERO_CASES` opens with TC2 followed by
 * TC8 — the same comparison across the same nodes, one tense apart — so a
 * visitor who does nothing still watches the wording change the database. A
 * third case would only be repetition, and a page that keeps moving while
 * someone is trying to read the copy under it is a page arguing with itself.
 */
const AUTOPLAY_CASES = 2;

type Phase = "typing" | "resolved";

/**
 * The reader's standing instruction to the reel — intent only, never a record
 * of where the reel got to. Whether autoplay has anything left is derived from
 * `played` and `phase` instead, because a state that mirrors other state has
 * to be kept in step by an effect, and an effect that calls `setState` in its
 * body is a cascading render.
 *
 * `running` → offer Pause. `paused` → offer Resume, picking up mid-question if
 * that is where it stopped. `done` → the reader chose a case themselves, so
 * the only sensible offer is Replay.
 */
type Control = "running" | "paused" | "done";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(onStoreChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onStoreChange);
  return () => query.removeEventListener("change", onStoreChange);
}

const getPrefersReducedMotion = () => window.matchMedia(REDUCED_MOTION).matches;

/**
 * The server cannot know the preference, so it assumes the cautious answer.
 * That is also what makes the server-rendered markup the static resolved state
 * rather than a half-typed question.
 */
const getPrefersReducedMotionOnServer = () => true;

/** The two lanes, in the order they are drawn. Only the verdict is data. */
const LANES = [
  { verdict: "historical", route: ["TimescaleDB", "SQL", "Matplotlib"] },
  { verdict: "realtime", route: ["InfluxDB", "Grafana"] },
] as const;

/**
 * The hero: the agent answering, using the runs that were actually captured.
 *
 * The page's argument is that the *wording* of a question decides which store
 * answers it. Stating that in a paragraph and stating it by showing TC2 followed
 * by TC8 — the same comparison across the same nodes, differing only in tense,
 * answered by different databases in different query languages — are not the
 * same act. This does the second.
 *
 * The frame reads downwards as one sentence: the question types, the trigger
 * phrase inside it is underlined, one of two permanently visible lanes lights
 * up, the classifier's own reasoning appears under it, and the chart it
 * produced fills the bottom. Three decisions are worth knowing about:
 *
 * - **Both lanes are always on screen.** The four cases alternate historical,
 *   realtime, historical, realtime, so every transition flips lanes. Drawing
 *   only the winning one would make each case a fact; drawing both makes the
 *   switch between them the fact, which is what the section is claiming.
 * - **The chart is cropped, not shrunk.** `<FocalImage>` frames the chart
 *   region of each capture rather than the whole application window. The whole
 *   window is still on the page — nine of them, in `#demo`. This is the
 *   close-up; that is the wide shot.
 * - **The reasoning is lifted out of the JPEG.** Each capture contains the
 *   classifier's justification as ~8px of screenshot. It is transcribed into
 *   the dictionary and set in real type, so the *why* is readable and the
 *   frame stops restating what the image below it already says.
 *
 * Three things make it safe to put an animation here:
 *
 * 1. **It server-renders resolved.** Initial state is the first case fully
 *    answered, so the HTML a crawler or a JavaScript-less browser receives is a
 *    complete question, verdict, route, reasoning and chart.
 *    `e2e/template.spec.ts` asserts that page renders without JavaScript.
 * 2. **Reduced motion stops at that state.** The cycle only starts if the user
 *    has not asked for less motion, so honouring the preference is the absence
 *    of an effect rather than a second code path.
 * 3. **Images mount as the cycle reaches them.** The captures are ~3000px
 *    JPEGs; rendering four would put roughly a megabyte above the fold. A
 *    visitor who does not wait past the first case pays for one.
 */
export default function HeroTerminal({ className }: { className?: string }) {
  const { t } = useLanguage();

  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("resolved");
  const [typed, setTyped] = useState<number | null>(null);
  const [hovered, setHovered] = useState(false);
  const [control, setControl] = useState<Control>("running");
  /** How many cases the reel has played on its own, including the opening one. */
  const [played, setPlayed] = useState(1);
  // Highest case reached so far. Images below this stay mounted so returning to
  // one is a cross-fade rather than a reload.
  const [reached, setReached] = useState(0);
  /**
   * Announced only for a case the reader chose. An `aria-live` region that
   * also fired on autoplay would talk over them twice on arrival, for a change
   * they did not ask for.
   */
  const [announcement, setAnnouncement] = useState("");

  // `useSyncExternalStore` rather than reading matchMedia in an effect: it
  // gives React a server snapshot for SSR, and it keeps the preference live, so
  // a reader who turns reduced motion on mid-visit stops the cycle rather than
  // having to reload. The Navbar reads window scroll the same way.
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    getPrefersReducedMotion,
    getPrefersReducedMotionOnServer
  );
  const animating = !prefersReducedMotion;
  /** Autoplay still owes the reader a case it has not shown them. */
  const autoplayLeft = control !== "done" && played < AUTOPLAY_CASES;
  const running = animating && control === "running" && !hovered && autoplayLeft;

  const current = HERO_CASES[index];
  const caseText = useCallback(
    (c: HeroCase, field: string) => t(`demo.cases.${c.key}.${field}`),
    [t]
  );
  const question = caseText(current, "question");

  // No effect starts the cycle. The first case renders resolved — server-side
  // and on first paint — and the hold-and-advance effect below picks it up from
  // there, so the hero is a complete answer immediately and only then begins
  // moving. If motion is unwelcome it simply never begins.
  //
  // The typewriter. One interval for the whole question rather than a timeout
  // per character, so pausing is a single cleanup.
  // The typewriter answers to the pause button and nothing else — in
  // particular not to `hovered`, which covers the tab strip. Pausing on hover
  // there would mean a reader who clicks "GPU · last week" and leaves the
  // pointer where it is watches their own question freeze after one character.
  // Hovering holds the *reel* on its current case; it never interrupts a
  // question that has started arriving.
  const typewriterPaused = control === "paused";
  useEffect(() => {
    if (!animating || typewriterPaused || phase !== "typing" || typed === null) return;
    if (typed >= question.length) {
      const id = setTimeout(() => setPhase("resolved"), CLASSIFY_DELAY);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => setTyped(typed + 1), TYPE_INTERVAL);
    return () => clearTimeout(id);
  }, [animating, typewriterPaused, phase, typed, question.length]);

  // Advance to the next case once the current one has been held. Stops of its
  // own accord after AUTOPLAY_CASES rather than looping at the reader.
  useEffect(() => {
    if (!running || phase !== "resolved") return;
    const id = setTimeout(
      () => {
        const next = (index + 1) % HERO_CASES.length;
        setReached((r) => Math.max(r, next));
        setIndex(next);
        setPhase("typing");
        setTyped(0);
        setPlayed((p) => p + 1);
      },
      played === 1 ? FIRST_HOLD : HOLD
    );
    return () => clearTimeout(id);
  }, [running, phase, index, played]);

  /** Jump to a case and retype its question, so it reads as having been asked. */
  const goTo = useCallback(
    (target: number) => {
      const c = HERO_CASES[target];
      setReached((r) => Math.max(r, target));
      setIndex(target);
      // Choosing a case is taking over. The reel does not resume behind them.
      setControl("done");
      setAnnouncement(
        t("hero.terminal.announce")
          .replace("{verdict}", c.verdict)
          .replace("{route}", c.route.join(", "))
      );
      if (prefersReducedMotion) {
        setPhase("resolved");
        setTyped(null);
        return;
      }
      setPhase("typing");
      setTyped(0);
    },
    [prefersReducedMotion, t]
  );

  /** Restart the reel from the top. Only offered once autoplay has finished. */
  const replay = useCallback(() => {
    setIndex(0);
    setPlayed(1);
    setControl("running");
    setPhase("typing");
    setTyped(0);
    setAnnouncement("");
  }, []);

  const resolved = phase === "resolved";

  /**
   * What the transport offers right now.
   *
   * "Finished" is deliberately not `autoplayLeft`: the reel has no case left
   * to *start* the moment the last one begins typing, but there is still
   * motion on screen until that question resolves, and offering Replay while
   * something is still typing would be a lie about what the button does.
   */
  const finished = control === "done" || (played >= AUTOPLAY_CASES && resolved);
  const transport = finished
    ? { label: t("hero.terminal.replay"), Icon: ReplayIcon, onClick: replay }
    : control === "paused"
      ? {
          label: t("hero.terminal.play"),
          Icon: PlayIcon,
          onClick: () => setControl("running"),
        }
      : {
          label: t("hero.terminal.pause"),
          Icon: PauseIcon,
          onClick: () => setControl("paused"),
        };

  const shownQuestion =
    phase === "typing" && typed !== null ? question.slice(0, typed) : question;
  const trigger = caseText(current, "trigger");
  // Searched in what is on screen, not in the full question, so the phrase is
  // only marked once it has finished typing — underlining half of "over the
  // last day" points at nothing. A missing or mismatched `trigger` key gives
  // -1 here and the question simply renders unmarked, rather than throwing or
  // leaking the key path into the page.
  const triggerAt = shownQuestion.indexOf(trigger);

  return (
    <div
      className={cn("mx-auto w-full max-w-4xl", className)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
    >
      <div className="overflow-hidden rounded-card border border-border bg-surface shadow-xl">
        {/* Window chrome. Decorative — it says "application" so the capture
            below reads as a screen rather than a background image — except for
            the transport control, which is the WCAG 2.2.2 mechanism for
            content that moves. Hover-pause is not one: it does not exist on a
            touch screen. */}
        <div className="flex items-center gap-2 border-b border-border bg-surface-alt px-4 py-3">
          <span aria-hidden="true" className="h-3 w-3 rounded-full bg-signal-crit/70" />
          <span aria-hidden="true" className="h-3 w-3 rounded-full bg-signal-warn/70" />
          <span aria-hidden="true" className="h-3 w-3 rounded-full bg-signal-ok/70" />
          <span
            aria-hidden="true"
            className="ml-3 font-mono text-mono-xs text-foreground-muted"
          >
            {t("hero.terminal.ask")}
          </span>

          {animating && (
            <button
              type="button"
              onClick={transport.onClick}
              className={cn(
                "ml-auto flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1",
                "font-mono text-mono-xs text-foreground-muted transition-colors",
                "hover:border-border-strong hover:text-foreground"
              )}
            >
              <transport.Icon className="h-3.5 w-3.5" />
              <span>{transport.label}</span>
            </button>
          )}
        </div>

        {/* The question. `aria-live` is deliberately absent: the text is being
            typed one character at a time, and announcing every keystroke would
            be unusable. The full question is in the DOM either way, and the
            tabs below name each case. */}
        <p className="flex gap-3 px-5 pt-5 pb-4 font-mono text-mono-sm text-foreground sm:px-6 sm:text-small">
          <span aria-hidden="true" className="shrink-0 text-primary">
            &gt;
          </span>
          <span className="min-w-0">
            {triggerAt >= 0 ? (
              <>
                {shownQuestion.slice(0, triggerAt)}
                {/* The phrase that decided the route, marked in the colour of
                    the lane it chose. This is the causal claim, pointed at. */}
                <mark
                  className={cn(
                    "bg-transparent decoration-2 underline-offset-4 transition-colors duration-300",
                    resolved
                      ? current.verdict === "realtime"
                        ? "text-secondary underline decoration-secondary/60"
                        : "text-primary underline decoration-primary/60"
                      : "text-foreground"
                  )}
                >
                  {trigger}
                </mark>
                {shownQuestion.slice(triggerAt + trigger.length)}
              </>
            ) : (
              shownQuestion
            )}
            {animating && !resolved && (
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-[1em] w-[0.5em] translate-y-[0.1em] animate-pulse bg-primary"
              />
            )}
          </span>
        </p>

        {/* The two lanes. Both always drawn; the verdict decides which is lit.
            Reserved height throughout, so resolving never shifts the chart. */}
        <div className="border-t border-border px-5 py-4 sm:px-6">
          <ul className="space-y-1.5">
            {LANES.map((lane) => {
              const lit = resolved && lane.verdict === current.verdict;
              const isRealtime = lane.verdict === "realtime";
              return (
                // The losing lane is greyed, never faded. Opacity would have
                // been the easy way to say "not this one", and it would have
                // dropped this text under 2:1 against the surface — a WCAG
                // failure that `accessibility.spec.ts` would have caught, for
                // content that is still there to be read. Colour and case
                // carry the distinction instead, and the lit lane gets a tint
                // behind it so the winner is obvious at a glance.
                <li
                  key={lane.verdict}
                  className={cn(
                    // Tighter gutters below `sm` so the longer historical route
                    // stays on one line: a lane that wraps and a lane that does
                    // not stop reading as a comparison of two equal things.
                    "-mx-2 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-md px-2 py-1 sm:gap-x-3",
                    "transition-colors duration-300",
                    lit && (isRealtime ? "bg-secondary/8" : "bg-primary/8")
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-300",
                      lit
                        ? isRealtime
                          ? "bg-secondary"
                          : "bg-primary"
                        : "bg-border-strong"
                    )}
                  />
                  <code
                    className={cn(
                      "w-20 shrink-0 font-mono text-mono-xs tracking-wider transition-colors duration-300 sm:w-24",
                      lit
                        ? isRealtime
                          ? "text-secondary uppercase"
                          : "text-primary uppercase"
                        : "text-foreground-muted"
                    )}
                  >
                    {lane.verdict}
                  </code>
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    {lane.route.map((step, stepIndex) => (
                      <span key={step} className="flex items-center gap-2">
                        {stepIndex > 0 && (
                          <span
                            aria-hidden="true"
                            className="font-mono text-mono-xs text-foreground-muted"
                          >
                            ·
                          </span>
                        )}
                        <span
                          className={cn(
                            "font-mono text-mono-xs transition-all duration-300",
                            lit ? "text-foreground-secondary" : "text-foreground-muted"
                          )}
                          // Each hop in the winning lane arrives a beat after
                          // the one before it, so the route reads as travelled
                          // rather than as a list that appeared.
                          style={
                            lit ? { transitionDelay: `${stepIndex * 120}ms` } : undefined
                          }
                        >
                          {step}
                        </span>
                      </span>
                    ))}
                  </span>
                </li>
              );
            })}
          </ul>

          {/* The classifier's own justification, transcribed out of the
              capture. The left rule echoes the REASONING panel it came from.
              `.measure` is load-bearing: at ~130 characters this would
              otherwise set the widest line on the page. */}
          <div
            className={cn(
              // The floor is the height of a two-line reasoning, which all four
              // are on a desktop measure. Without it, cases whose sentence wraps
              // differently would nudge the chart as the reel moved.
              "mt-4 min-h-[4.75rem] border-l-2 pl-4 transition-all duration-300",
              resolved ? "opacity-100" : "opacity-0",
              current.verdict === "realtime" ? "border-secondary/50" : "border-primary/50"
            )}
          >
            <p className="font-mono text-mono-xs tracking-widest text-foreground-muted uppercase">
              {t("hero.terminal.reasoningLabel")}
            </p>
            <p className="measure mt-1 text-small text-foreground-secondary">
              {caseText(current, "reasoning")}
            </p>
          </div>
        </div>

        {/* The answer. All reached captures stay mounted and stacked so moving
            between cases cross-fades instead of reloading. The box aspect is
            fixed and the crop varies, rather than the other way round: a frame
            that changed height every few seconds would move the buttons under
            it while someone was reaching for them. */}
        <div className="relative aspect-3/2 overflow-hidden border-t border-border bg-background sm:aspect-12/5">
          {HERO_CASES.map((c, i) => {
            if (i > reached) return null;
            const active = i === index;
            return (
              <FocalImage
                key={c.id}
                src={c.src}
                alt={
                  active
                    ? t("hero.screenAlt")
                        .replace("{question}", caseText(c, "question"))
                        .replace("{verdict}", c.verdict)
                    : ""
                }
                // An inactive capture is decorative: it is faded out and its
                // active twin already carries the description.
                aria-hidden={!active}
                width={c.width}
                height={c.height}
                focal={c.focal}
                // A live panel carries its scale on the left, so a centred
                // crop would take the y-axis with it.
                anchor={c.verdict === "realtime" ? "left" : "center"}
                // Describes the <img>, which the focal crop lays out at roughly
                // `boxWidth / focal.w` — far wider than the box itself.
                sizes="(max-width: 768px) 250vw, 2200px"
                priority={i === 0}
                className={cn(
                  "transition-opacity duration-500",
                  active && resolved ? "opacity-100" : "opacity-0"
                )}
              />
            );
          })}
        </div>
      </div>

      {/* Case selector. Real buttons: reachable by keyboard, and each names the
          question it jumps to rather than saying "slide 2". The visible labels
          are the temporal phrase, so the pair the section exists for — the same
          CPU comparison one tense apart — is legible before anything moves. */}
      <div
        className="mt-5 flex flex-wrap items-center justify-center gap-2"
        role="group"
        aria-label={t("hero.terminal.casesLabel")}
      >
        {HERO_CASES.map((c, i) => {
          const isRealtime = c.verdict === "realtime";
          const active = i === index;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => goTo(i)}
              aria-current={active}
              aria-label={caseText(c, "question")}
              className={cn(
                "rounded-full border px-3 py-1.5 font-mono text-mono-xs transition-colors duration-300",
                active
                  ? isRealtime
                    ? "border-secondary/50 bg-secondary/10 text-secondary"
                    : "border-primary/50 bg-primary/10 text-primary"
                  : "border-border text-foreground-muted hover:border-border-strong hover:text-foreground"
              )}
            >
              {caseText(c, "tab")}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </div>
  );
}

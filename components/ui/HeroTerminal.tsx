"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { HERO_CASES } from "@/constants";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/utils";
import type { BatteryCase } from "@/types";

/** Milliseconds per character while the question types in. */
const TYPE_INTERVAL = 28;
/** Pause after the question completes, before the verdict resolves. */
const CLASSIFY_DELAY = 480;
/** How long a fully resolved case is held before the next one begins. */
const HOLD = 5200;

type Phase = "typing" | "resolved";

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

/**
 * The hero: the agent answering, using the runs that were actually captured.
 *
 * The page's argument is that the *wording* of a question decides which store
 * answers it. Stating that in a paragraph and stating it by showing TC2 followed
 * by TC8 — the same comparison across the same nodes, differing only in tense,
 * answered by different databases in different query languages — are not the
 * same act. This does the second.
 *
 * Three things make it safe to put an animation here:
 *
 * 1. **It server-renders resolved.** Initial state is the first case fully
 *    answered, so the HTML a crawler or a JavaScript-less browser receives is a
 *    complete question, verdict, route and screenshot. `e2e/template.spec.ts`
 *    asserts that page renders without JavaScript.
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
  const [paused, setPaused] = useState(false);
  // Highest case reached so far. Images below this stay mounted so returning to
  // one is a cross-fade rather than a reload.
  const [reached, setReached] = useState(0);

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

  const current = HERO_CASES[index];
  const questionFor = useCallback(
    (c: BatteryCase) => t(`demo.cases.${c.key}.question`),
    [t]
  );
  const question = questionFor(current);

  // No effect starts the cycle. The first case renders resolved — server-side
  // and on first paint — and the hold-and-advance effect below picks it up from
  // there, so the hero is a complete answer immediately and only then begins
  // moving. If motion is unwelcome it simply never begins.
  //
  // The typewriter. One interval for the whole question rather than a timeout
  // per character, so pausing is a single cleanup.
  useEffect(() => {
    if (!animating || paused || phase !== "typing" || typed === null) return;
    if (typed >= question.length) {
      const id = setTimeout(() => setPhase("resolved"), CLASSIFY_DELAY);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => setTyped(typed + 1), TYPE_INTERVAL);
    return () => clearTimeout(id);
  }, [animating, paused, phase, typed, question.length]);

  // Advance to the next case once the current one has been held.
  useEffect(() => {
    if (!animating || paused || phase !== "resolved") return;
    const id = setTimeout(() => {
      const next = (index + 1) % HERO_CASES.length;
      setReached((r) => Math.max(r, next));
      setIndex(next);
      setPhase("typing");
      setTyped(0);
    }, HOLD);
    return () => clearTimeout(id);
  }, [animating, paused, phase, index]);

  const goTo = useCallback((target: number) => {
    setReached((r) => Math.max(r, target));
    setIndex(target);
    setPhase("resolved");
    setTyped(null);
  }, []);

  const isRealtime = current.verdict === "realtime";
  const shownQuestion =
    phase === "typing" && typed !== null ? question.slice(0, typed) : question;
  const resolved = phase === "resolved";

  return (
    <div className={cn("mx-auto w-full max-w-4xl", className)}>
      <div
        className="overflow-hidden rounded-card border border-border bg-surface shadow-xl"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        {/* Window chrome. Decorative — it says "application" so the capture
            below reads as a screen rather than a background image. */}
        <div
          aria-hidden="true"
          className="flex items-center gap-2 border-b border-border bg-surface-alt px-4 py-3"
        >
          <span className="h-3 w-3 rounded-full bg-signal-crit/70" />
          <span className="h-3 w-3 rounded-full bg-signal-warn/70" />
          <span className="h-3 w-3 rounded-full bg-signal-ok/70" />
          <span className="ml-3 font-mono text-mono-xs text-foreground-muted">
            {t("hero.terminal.ask")}
          </span>
        </div>

        {/* The question. `aria-live` is deliberately absent: the text is being
            typed one character at a time, and announcing every keystroke would
            be unusable. The full question is in the DOM either way, and the
            dot controls below name each case. */}
        <p className="flex gap-3 px-5 py-5 font-mono text-mono-sm text-foreground sm:px-6 sm:text-small">
          <span aria-hidden="true" className="shrink-0 text-primary">
            &gt;
          </span>
          <span className="min-w-0">
            {shownQuestion}
            {animating && !resolved && (
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-[1em] w-[0.5em] translate-y-[0.1em] animate-pulse bg-primary"
              />
            )}
          </span>
        </p>

        {/* Verdict and route. Reserved height, so resolving does not shift the
            image below it — the row occupies its space while still empty. */}
        <div
          className={cn(
            "flex min-h-[3.75rem] flex-wrap items-center gap-x-4 gap-y-2 border-t border-border px-5 py-4 sm:px-6",
            "transition-opacity duration-300",
            resolved ? "opacity-100" : "opacity-0"
          )}
        >
          <span className="font-mono text-mono-xs tracking-widest text-foreground-muted uppercase">
            {t("hero.terminal.classified")}
          </span>
          <code
            className={cn(
              "rounded-full border px-3 py-1 font-mono text-mono-xs",
              isRealtime
                ? "border-secondary/40 bg-secondary/10 text-secondary"
                : "border-primary/40 bg-primary/10 text-primary"
            )}
          >
            {current.verdict}
          </code>
          <span className="font-mono text-mono-xs text-foreground-muted">
            {current.route.join(" · ")}
          </span>
        </div>

        {/* The answer. All reached captures stay mounted and stacked so moving
            between cases cross-fades instead of reloading. */}
        <div
          className="relative border-t border-border bg-background"
          style={{ aspectRatio: `${current.width} / ${current.height}` }}
        >
          {HERO_CASES.map((c, i) => {
            if (i > reached) return null;
            const active = i === index;
            return (
              <Image
                key={c.id}
                src={c.src}
                alt={
                  active
                    ? t("hero.screenAlt")
                        .replace("{question}", questionFor(c))
                        .replace("{verdict}", c.verdict)
                    : ""
                }
                // An inactive capture is decorative: it is faded out and its
                // active twin already carries the description.
                aria-hidden={!active}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 900px"
                priority={i === 0}
                className={cn(
                  "object-cover transition-opacity duration-500",
                  active && resolved ? "opacity-100" : "opacity-0"
                )}
              />
            );
          })}
        </div>
      </div>

      {/* Case selector. Real buttons: reachable by keyboard, and each names the
          question it jumps to rather than saying "slide 2". */}
      <div className="mt-5 flex items-center justify-center gap-2">
        {HERO_CASES.map((c, i) => (
          <button
            key={c.id}
            type="button"
            onClick={() => goTo(i)}
            aria-current={i === index}
            aria-label={questionFor(c)}
            className={cn(
              "h-2.5 rounded-full transition-all duration-300",
              i === index
                ? c.verdict === "realtime"
                  ? "w-8 bg-secondary"
                  : "w-8 bg-primary"
                : "w-2.5 bg-border-strong hover:bg-foreground-muted"
            )}
          />
        ))}
      </div>
    </div>
  );
}

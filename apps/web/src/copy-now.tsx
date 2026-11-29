import { useEffect, useState } from "react";

/**
 * Copies text on a click, with no page in between. `flash` is the button's brief "Copied";
 * `state` stays, for the line that says what to do next. When the browser refuses, `state` is
 * "refused" and the surface shows the text to select instead.
 */
export function useCopy(text: string | null) {
  const [state, setState] = useState<"idle" | "copied" | "refused">("idle");
  const [flash, setFlash] = useState(false);
  useEffect(() => {
    if (!flash) return;
    const timer = setTimeout(() => setFlash(false), 2500);
    return () => clearTimeout(timer);
  }, [flash]);
  const copy = async () => {
    if (text === null) return;
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
      setFlash(true);
    } catch {
      setState("refused");
      setFlash(false);
    }
  };
  return { state, flash, copy };
}

/** A button that copies right away: "Copied" with the magenta square, like the Copy lines. */
export function CopyNowButton({
  copier,
  ready,
  label,
  className,
}: {
  readonly copier: ReturnType<typeof useCopy>;
  /** False while the text loads; the button waits. */
  readonly ready: boolean;
  readonly label: string;
  readonly className: string;
}) {
  return (
    <button
      type="button"
      className={`${className} copy-now`}
      data-copied={copier.flash}
      disabled={!ready}
      onClick={() => void copier.copy()}
    >
      {copier.flash && <i aria-hidden="true" />}
      {copier.flash ? "Copied" : label}
    </button>
  );
}

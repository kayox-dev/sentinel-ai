import { Info } from "lucide-react";

interface AuthNoticeProps {
  /** Message to announce. The live region stays mounted so screen readers pick up changes. */
  message: string | null;
  /** Changes on every new notice so a repeated message is announced and animated again. */
  noticeKey?: number;
}

/** Polite, accessible notice used for actions that are not available yet. */
export function AuthNotice({ message, noticeKey = 0 }: AuthNoticeProps) {
  return (
    <div role="status" aria-live="polite" aria-atomic="true">
      {message ? (
        <div
          key={noticeKey}
          className="animate-notice-in mt-5 flex items-start gap-3 rounded-control border border-primary/45 bg-primary/12 px-4 py-3 text-[15px] leading-snug text-foreground"
        >
          <Info aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-primary-glow" />
          <span>{message}</span>
        </div>
      ) : null}
    </div>
  );
}

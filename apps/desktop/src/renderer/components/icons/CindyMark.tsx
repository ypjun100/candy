import { CINDY_MARK_PATH } from '@cindy/model-providers/branding';

/** Chrome's compact Cindy artwork, with foreground inherited from the surrounding theme. */
export function CindyMark({ size = 14, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden>
      <path d={CINDY_MARK_PATH} fill="currentColor" />
    </svg>
  );
}

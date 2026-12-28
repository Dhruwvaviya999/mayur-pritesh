import { createContext, useCallback, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { wedding } from '../data/wedding';
import { useI18n } from '../i18n';

type Phase = 'idle' | 'cover' | 'reveal';

const COVER_MS = 700;
const HOLD_MS = 140;
const REVEAL_MS = 900;
/** Extra time on the golden screen when it carries the maker's credit, so the line can be read. */
const CREDIT_MS = 700;

export type GoOptions = {
  /** Where the light starts from, in viewport pixels (the lamp's flame). Defaults to the centre. */
  origin?: { x: number; y: number };
  /** Show "Made with ♥ by …" at the foot of the golden screen. */
  credit?: boolean;
};

const TransitionContext = createContext<(to: string, options?: GoOptions) => void>(() => undefined);

/**
 * Navigates behind a bloom of lamp light: a circle of gold opens from `origin` until it fills
 * the screen, the page changes underneath, then the light fades away. Clip-path and opacity only.
 */
export function TransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>('idle');
  const [origin, setOrigin] = useState<{ x: number; y: number } | null>(null);
  const [credit, setCredit] = useState(false);
  const timers = useRef<number[]>([]);
  const busy = useRef(false);

  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);

  const go = useCallback(
    (to: string, options?: GoOptions) => {
      const later = (fn: () => void, ms: number) => {
        timers.current.push(window.setTimeout(fn, ms));
      };
      if (reduce) {
        navigate(to);
        window.scrollTo(0, 0);
        return;
      }
      if (busy.current) return;
      busy.current = true;
      const withCredit = Boolean(options?.credit && wedding.madeBy.en);
      setOrigin(options?.origin ?? null);
      setCredit(withCredit);
      setPhase('cover');
      later(() => {
        navigate(to);
        window.scrollTo(0, 0);
        // Let the new page paint under the light before it fades.
        later(() => {
          setPhase('reveal');
          later(() => {
            setPhase('idle');
            busy.current = false;
          }, REVEAL_MS + 50);
        }, HOLD_MS);
      }, COVER_MS + (withCredit ? CREDIT_MS : 0));
    },
    [navigate, reduce],
  );

  return (
    <TransitionContext.Provider value={go}>
      {children}
      <Veil phase={phase} origin={origin} credit={credit} />
    </TransitionContext.Provider>
  );
}

export function usePageTransition() {
  return useContext(TransitionContext);
}

function Veil({ phase, origin, credit }: { phase: Phase; origin: { x: number; y: number } | null; credit: boolean }) {
  const { t, L } = useI18n();
  // Mounted only while it is in use: nothing to paint on an idle page.
  if (phase === 'idle') return null;
  const style = {
    '--veil-in': `${COVER_MS}ms`,
    '--veil-out': `${REVEAL_MS}ms`,
    '--vx': origin ? `${origin.x}px` : '50%',
    '--vy': origin ? `${origin.y}px` : '50%',
  } as CSSProperties;
  return (
    <div aria-hidden="true" data-phase={phase} className="veil no-print pointer-events-none fixed inset-0 z-[60] grid place-items-center" style={style}>
      <div className="veil-light absolute inset-0" />
      <div className="relative px-6 text-center text-maroon">
        <p className="veil-word font-display text-[clamp(1.9rem,8vw,3rem)] leading-[1.6]">{t.common.shubhVivah}</p>
      </div>
      {credit && (
        <p className="veil-credit absolute inset-x-0 bottom-[calc(2rem+var(--safe-b))] px-6 text-center text-[0.925em] leading-(--lh-body) text-maroon">
          {t.footer.madeBy(L(wedding.madeBy))}
        </p>
      )}
    </div>
  );
}

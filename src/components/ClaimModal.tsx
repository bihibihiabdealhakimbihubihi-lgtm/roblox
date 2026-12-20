import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  Loader2,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CLAIM_FLOW_CONFIG,
  RARITY_STYLES,
  type StoreItem,
} from '../data/storeConfig';

export interface ClaimRecord {
  id: string;
  itemId: string;
  itemName: string;
  itemRarity: string;
  username: string;
  createdAt: string;
}

interface ClaimModalProps {
  item: StoreItem | null;
  onClose: () => void;
  onSaveRequest: (record: ClaimRecord) => void;
}

type ModalStep = 'form' | 'status';
type StepState = 'pending' | 'active' | 'done' | 'failed';

const USERNAME_PATTERN = /^[a-zA-Z0-9_]{3,20}$/;

/** Natural 3–5 second pacing per check stage */
const STEP_DURATIONS_MS = [3200, 3600, 3900, 3100] as const;

function validateRobloxUsername(raw: string): string | null {
  const cleaned = raw.trim().replace(/^@/, '');
  if (!cleaned) {
    return 'Please enter your Roblox username.';
  }
  if (cleaned.length < 3 || cleaned.length > 20) {
    return 'Roblox usernames must be 3 to 20 characters long.';
  }
  if (!USERNAME_PATTERN.test(cleaned)) {
    return 'Use only letters, numbers, and underscores.';
  }
  if (cleaned.startsWith('_') || cleaned.endsWith('_') || cleaned.includes('__')) {
    return 'Username cannot start, end, or repeat underscores.';
  }
  return null;
}

function RobloxUserIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M21 24C21 16.5 26 12 32 12C38 12 43 16.5 43 24V26H21V24Z"
        fill="#475569"
        stroke="#0f172a"
        strokeWidth="2.2"
      />
      <circle
        cx="32"
        cy="27"
        r="10"
        fill="#cbd5e1"
        stroke="#0f172a"
        strokeWidth="2.2"
      />
      <path
        d="M22.5 23.5C25 17 30 14.5 34.5 14.5C38.5 14.5 41 16.8 42.2 21.5C39.2 19.6 35.5 19.8 32 21C28.8 22.1 25.5 22.2 22.5 23.5Z"
        fill="#475569"
      />
      <circle cx="28.5" cy="26.5" r="1.4" fill="#0f172a" />
      <circle cx="35.5" cy="26.5" r="1.4" fill="#0f172a" />
      <path
        d="M28.5 31C29.8 32.5 34.2 32.5 35.5 31"
        stroke="#0f172a"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M14 51C14 43 21 38 32 38C43 38 50 43 50 51V53H14V51Z"
        fill="#94a3b8"
        stroke="#0f172a"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ClaimModal({ item, onClose, onSaveRequest }: ClaimModalProps) {
  const [step, setStep] = useState<ModalStep>('form');
  const [username, setUsername] = useState('');
  const [submittedUsername, setSubmittedUsername] = useState('');
  const [error, setError] = useState<string | null>(null);

  const [stepStates, setStepStates] = useState<[StepState, StepState, StepState, StepState]>([
    'pending',
    'pending',
    'pending',
    'pending',
  ]);
  const [visibleCount, setVisibleCount] = useState(1);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [progressPercent, setProgressPercent] = useState(0);
  const [record, setRecord] = useState<ClaimRecord | null>(null);
  const [imgError, setImgError] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<number[]>([]);
  const rafIdRef = useRef<number | null>(null);
  const submittingRef = useRef(false);
  const cancelledRef = useRef(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const stopProgressAnimation = () => {
    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
  };

  const setBarVisualRatio = (ratio: number) => {
    const clamped = Math.max(0, Math.min(1, ratio));
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${clamped})`;
    }
    const nextPct = Math.round(clamped * 100);
    setProgressPercent((prev) => (prev === nextPct ? prev : nextPct));
  };

  const clearTimers = () => {
    cancelledRef.current = true;
    stopProgressAnimation();
    for (let i = 0; i < timersRef.current.length; i += 1) {
      window.clearTimeout(timersRef.current[i]);
    }
    timersRef.current = [];
  };

  const itemId = item?.id ?? null;

  useEffect(() => {
    if (!itemId) {
      clearTimers();
      return;
    }

    clearTimers();
    cancelledRef.current = false;
    submittingRef.current = false;
    setStep('form');
    setUsername('');
    setSubmittedUsername('');
    setError(null);
    setStepStates(['pending', 'pending', 'pending', 'pending']);
    setVisibleCount(1);
    setActiveStageIdx(0);
    setProgressPercent(0);
    setRecord(null);
    setImgError(false);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);
    timersRef.current.push(focusTimer);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseRef.current();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimers();
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemId]);

  if (!item) return null;

  const rarityStyle = RARITY_STYLES[item.rarity];
  const allStepsDone = stepStates.every((state) => state === 'done');
  const hasFailedStep = stepStates.some((state) => state === 'failed');

  const statusSteps = [
    {
      title: 'USERNAME FORMAT CHECK',
      activeSubtitle: `Checking format rules for "${submittedUsername}"...`,
      doneSubtitle: `Format valid (demo check): ${submittedUsername}`,
      failedSubtitle: 'Username format check did not pass.',
      state: stepStates[0],
    },
    {
      title: 'REQUEST RECEIVED',
      activeSubtitle: `Saving local selection for ${item.name}...`,
      doneSubtitle: `Saved locally: ${item.name}`,
      failedSubtitle: 'Could not save request record on this device.',
      state: stepStates[1],
    },
    {
      title: 'REQUEST PROCESSING',
      activeSubtitle: 'Validating demo request summary fields...',
      doneSubtitle: record
        ? `Demo summary prepared (${record.id})`
        : 'Demo summary prepared.',
      failedSubtitle: 'Summary validation failed.',
      state: stepStates[2],
    },
    {
      title: 'READY TO CONTINUE',
      activeSubtitle: 'Confirming all local demo checks passed...',
      doneSubtitle: 'Local format & demo check complete.',
      failedSubtitle: 'Verification checks incomplete.',
      state: stepStates[3],
    },
  ];

  const runStageWithProgress = (
    stageIdx: number,
    durationMs: number,
    onComplete: () => void
  ) => {
    stopProgressAnimation();
    const baseRatio = stageIdx * 0.25;
    const maxStageAdvance = 0.23; // Hold just below the next 25% milestone until actual check succeeds
    const startedAt = performance.now();

    const tick = (now: number) => {
      if (cancelledRef.current) return;
      const elapsed = now - startedAt;
      const t = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - t, 1.8);
      setBarVisualRatio(baseRatio + eased * maxStageAdvance);

      if (t < 1) {
        rafIdRef.current = window.requestAnimationFrame(tick);
      } else {
        rafIdRef.current = null;
      }
    };

    rafIdRef.current = window.requestAnimationFrame(tick);

    const timerId = window.setTimeout(() => {
      if (cancelledRef.current) return;
      stopProgressAnimation();
      onComplete();
    }, durationMs);
    timersRef.current.push(timerId);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingRef.current) return;

    const validationError = validateRobloxUsername(username);
    if (validationError) {
      setError(validationError);
      return;
    }

    submittingRef.current = true;
    cancelledRef.current = false;
    setError(null);

    const cleanedUsername = username.trim().replace(/^@/, '');
    setSubmittedUsername(cleanedUsername);
    setStepStates(['active', 'pending', 'pending', 'pending']);
    setVisibleCount(1);
    setActiveStageIdx(0);
    setProgressPercent(0);
    setRecord(null);
    setStep('status');

    // Stage 1 (3.2s): Perform genuine client-side Roblox username-format check
    runStageWithProgress(0, STEP_DURATIONS_MS[0], () => {
      const usernameOk =
        cleanedUsername.length >= 3 &&
        validateRobloxUsername(cleanedUsername) === null;

      if (!usernameOk) {
        setStepStates(['failed', 'pending', 'pending', 'pending']);
        submittingRef.current = false;
        return;
      }

      setBarVisualRatio(0.25);
      setStepStates(['done', 'active', 'pending', 'pending']);
      setVisibleCount(2);
      setActiveStageIdx(1);

      // Stage 2 (3.6s): Build local ClaimRecord and persist it via onSaveRequest
      runStageWithProgress(1, STEP_DURATIONS_MS[1], () => {
        const nextRecord: ClaimRecord = {
          id: `REQ-${Date.now().toString(36).toUpperCase()}`,
          itemId: item.id,
          itemName: item.name,
          itemRarity: item.rarity,
          username: cleanedUsername,
          createdAt: new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
        };

        let receivedOk = false;
        try {
          onSaveRequest(nextRecord);
          receivedOk = Boolean(
            nextRecord.id && nextRecord.itemId && nextRecord.username
          );
        } catch {
          receivedOk = false;
        }

        if (!receivedOk) {
          setStepStates(['done', 'failed', 'pending', 'pending']);
          submittingRef.current = false;
          return;
        }

        setRecord(nextRecord);
        setBarVisualRatio(0.5);
        setStepStates(['done', 'done', 'active', 'pending']);
        setVisibleCount(3);
        setActiveStageIdx(2);

        // Stage 3 (3.9s): Validate serialized local summary payload
        runStageWithProgress(2, STEP_DURATIONS_MS[2], () => {
          let preparedOk = false;
          try {
            const parsed = JSON.parse(JSON.stringify(nextRecord)) as ClaimRecord;
            preparedOk = Boolean(
              parsed.id &&
                parsed.itemName &&
                parsed.itemRarity &&
                parsed.username &&
                parsed.createdAt
            );
          } catch {
            preparedOk = false;
          }

          if (!preparedOk) {
            setStepStates(['done', 'done', 'failed', 'pending']);
            submittingRef.current = false;
            return;
          }

          setBarVisualRatio(0.75);
          setStepStates(['done', 'done', 'done', 'active']);
          setVisibleCount(4);
          setActiveStageIdx(3);

          // Stage 4 (3.1s): Confirm all local checks succeeded before unlocking CONTINUE
          runStageWithProgress(3, STEP_DURATIONS_MS[3], () => {
            const readyOk = usernameOk && receivedOk && preparedOk;
            if (!readyOk) {
              setStepStates(['done', 'done', 'done', 'failed']);
              submittingRef.current = false;
              return;
            }

            setBarVisualRatio(1);
            setStepStates(['done', 'done', 'done', 'done']);
            setActiveStageIdx(4);
          });
        });
      });
    });
  };

  const handleRetry = () => {
    clearTimers();
    cancelledRef.current = false;
    submittingRef.current = false;
    setStepStates(['pending', 'pending', 'pending', 'pending']);
    setVisibleCount(1);
    setActiveStageIdx(0);
    setProgressPercent(0);
    setStep('form');
  };

  const handleContinue = () => {
    if (!allStepsDone) return;
    const configuredUrl = CLAIM_FLOW_CONFIG.nextStepUrl.trim();
    if (configuredUrl && /^https?:\/\//i.test(configuredUrl)) {
      window.location.assign(configuredUrl);
      return;
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto overscroll-contain"
      role="dialog"
      aria-modal="true"
      aria-labelledby="claim-modal-title"
    >
      {/* Lightweight Dark Scrim */}
      <button
        type="button"
        aria-label="Close modal"
        onClick={onClose}
        className="fixed inset-0 bg-[#02050b]/85 cursor-pointer"
      />

      {/* Modal Shell */}
      <div
        className={`relative z-10 my-auto w-full max-w-[440px] max-h-[92dvh] overflow-y-auto overflow-x-hidden overscroll-contain rounded-[22px] text-white ${
          step === 'status'
            ? 'modal-shell-step2 border-2 border-[#00d9ff] bg-[#0b1523]'
            : 'modal-shell-elevated border border-sky-400/40 bg-[#0a1220]'
        }`}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            step === 'status'
              ? 'bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.16),transparent_58%)]'
              : 'bg-[radial-gradient(ellipse_at_top,rgba(14,165,233,0.12),transparent_58%)]'
          }`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/45 to-transparent"
        />

        {/* Shared Modal Header (sticky inside scroll shell for small viewports) */}
        <div
          className={`sticky top-0 z-20 flex items-center justify-between gap-3 border-b px-4 sm:px-5 py-3.5 sm:py-4 ${
            step === 'status'
              ? 'border-slate-700/60 bg-[#172335]'
              : 'border-white/[0.08] bg-[#101a2a]'
          }`}
        >
          <h2
            id="claim-modal-title"
            className={`font-display text-base sm:text-[1.12rem] tracking-tight text-white truncate ${
              step === 'status' ? 'font-extrabold' : 'font-bold'
            }`}
          >
            {CLAIM_FLOW_CONFIG.modalTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close claim dialog"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-transparent text-slate-400 hover:border-white/[0.1] hover:bg-white/[0.06] hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <X className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />
          </button>
        </div>

        {/* STEP 1 — ITEM CLAIM POPUP */}
        {step === 'form' && (
          <div className="animate-fade-slide relative z-10 px-5 py-6 sm:px-6">
            <div className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#0d1726] p-3.5 shadow-inner">
              <div className="item-pedestal h-[74px] w-[74px] sm:h-[82px] sm:w-[82px] shrink-0 overflow-hidden rounded-xl ring-1 ring-inset ring-sky-400/35 flex items-center justify-center p-1">
                {!imgError ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    width={82}
                    height={82}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-contain mix-blend-lighten"
                  />
                ) : (
                  <Sparkles className="h-7 w-7 text-sky-400" aria-hidden="true" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-display text-lg sm:text-[1.2rem] font-extrabold tracking-tight text-white leading-tight break-words">
                  {item.name}
                </p>
                <span
                  className={`mt-2 inline-flex items-center rounded-md px-2.5 py-0.5 text-[10px] font-bold tracking-[0.06em] uppercase ${rarityStyle.badge}`}
                >
                  {item.rarity}
                </span>
              </div>
            </div>

            <p className="mt-5 text-center text-sm font-medium leading-relaxed text-slate-300 px-1">
              {CLAIM_FLOW_CONFIG.step1Prompt}
            </p>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4" noValidate>
              <div>
                <label htmlFor="roblox-username" className="sr-only">
                  Your Roblox username
                </label>
                <div className="relative flex items-center">
                  <span className="pointer-events-none absolute left-3.5 flex items-center justify-center">
                    <RobloxUserIcon className="h-6 w-6" />
                  </span>
                  <input
                    ref={inputRef}
                    id="roblox-username"
                    name="robloxUsername"
                    type="text"
                    autoComplete="username"
                    placeholder="Your Roblox username"
                    value={username}
                    onChange={(event) => {
                      setUsername(event.target.value);
                      if (error) setError(null);
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'roblox-username-error' : undefined}
                    className="w-full rounded-xl border border-white/[0.12] bg-[#070d18] pl-12 pr-4 py-3.5 text-sm sm:text-[15px] font-semibold text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/25 transition-colors"
                  />
                </div>
                {error && (
                  <p
                    id="roblox-username-error"
                    role="alert"
                    className="mt-2 text-center text-xs font-medium text-rose-400"
                  >
                    {error}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="primary-action-btn font-display w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#0ea5e9] to-[#0284c7] px-5 py-3.5 text-sm sm:text-[15px] font-extrabold tracking-[0.04em] text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <span>CLAIM NOW</span>
              </button>
            </form>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs font-medium text-slate-400">
              <ShieldCheck
                className="h-3.5 w-3.5 shrink-0 text-emerald-400"
                aria-hidden="true"
              />
              <span>{CLAIM_FLOW_CONFIG.securityNote}</span>
            </div>
          </div>
        )}

        {/* STEP 2 — REQUEST STATUS POPUP */}
        {step === 'status' && (
          <div className="animate-fade-slide relative z-10 px-4 py-4 sm:px-6 sm:py-5">
            {/* Circular User Icon + Cyan Heading + Honest Demo Label + Persistent Item/Username */}
            <div className="flex flex-col items-center">
              <div className="relative flex h-[66px] w-[66px] sm:h-[80px] sm:w-[80px] items-center justify-center">
                {!allStepsDone && !hasFailedStep && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-1 rounded-full border-2 border-transparent border-t-[#00d9ff] border-r-[#1fd360]/80 animate-spin motion-reduce:animate-none"
                    style={{ animationDuration: '1.6s' }}
                  />
                )}
                <div
                  className={`relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border-[3px] bg-[radial-gradient(circle_at_50%_40%,#162638_0%,#060d16_85%)] transition-colors duration-300 ${
                    hasFailedStep
                      ? 'border-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.35)]'
                      : allStepsDone
                        ? 'border-[#1fd360] shadow-[0_0_24px_rgba(31,211,96,0.42)]'
                        : 'border-[#00d9ff] shadow-[0_0_24px_rgba(0,217,255,0.45)]'
                  }`}
                >
                  <RobloxUserIcon className="h-10 w-10 sm:h-[50px] sm:w-[50px]" />
                </div>
              </div>

              <h3 className="font-display mt-2.5 sm:mt-3 text-center text-base sm:text-[1.2rem] font-black tracking-[0.04em] text-[#14dcff] drop-shadow-[0_0_12px_rgba(0,217,255,0.48)]">
                {CLAIM_FLOW_CONFIG.step2Heading}
              </h3>

              {/* Persistent Selected Item & Username Strip */}
              <div className="mt-2.5 flex w-full items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#0d1726]/90 px-3 py-2">
                <div className="item-pedestal h-8 w-8 shrink-0 overflow-hidden rounded-lg ring-1 ring-inset ring-sky-400/35 flex items-center justify-center p-0.5">
                  {!imgError ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      width={32}
                      height={32}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="h-full w-full object-contain mix-blend-lighten"
                    />
                  ) : (
                    <Sparkles className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  )}
                </div>
                <div className="min-w-0 flex-1 text-left">
                  <p className="font-display truncate text-xs font-bold text-white leading-tight">
                    {item.name}
                  </p>
                  <p className="truncate text-[11px] font-semibold text-sky-300 leading-tight">
                    @{submittedUsername}
                  </p>
                </div>
              </div>
            </div>

            {/* Sequential Status Cards (revealed one by one with smooth height/opacity transition) */}
            <div
              className="mt-3 sm:mt-3.5"
              aria-live="polite"
              aria-busy={!allStepsDone && !hasFailedStep}
            >
              {statusSteps.map((s, idx) => {
                const isVisible = idx < visibleCount;
                const isDone = s.state === 'done';
                const isActive = s.state === 'active';
                const isFailed = s.state === 'failed';

                const subtitleText = isDone
                  ? s.doneSubtitle
                  : isFailed
                    ? s.failedSubtitle
                    : s.activeSubtitle;

                return (
                  <div
                    key={s.title}
                    aria-hidden={!isVisible}
                    className={`grid transition-[grid-template-rows,opacity] duration-350 ease-out motion-reduce:transition-none ${
                      isVisible
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0 pointer-events-none'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className={idx > 0 ? 'pt-2 sm:pt-2.5' : ''}>
                        <div
                          className={`flex items-center gap-3 rounded-2xl border-2 px-3 py-2 sm:px-4 sm:py-2.5 transition-colors duration-300 ease-out ${
                            isDone
                              ? 'border-[#1fd360] bg-[#0a211c]'
                              : isFailed
                                ? 'border-rose-500/80 bg-rose-950/35'
                                : isActive
                                  ? 'border-[#00d9ff]/85 bg-[#0d1d2f] shadow-[0_0_16px_rgba(0,217,255,0.14)]'
                                  : 'border-slate-700/50 bg-[#0d1724]/55'
                          }`}
                        >
                          <div
                            className={`flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                              isDone
                                ? 'bg-[#1fd360] text-[#052e16]'
                                : isFailed
                                  ? 'bg-rose-500/20 text-rose-400'
                                  : isActive
                                    ? 'bg-cyan-500/20 text-[#22d3ee]'
                                    : 'bg-slate-800/90 text-slate-500'
                            }`}
                          >
                            {isDone ? (
                              <Check
                                className="animate-check-pop h-5 w-5"
                                strokeWidth={3}
                                aria-hidden="true"
                              />
                            ) : isFailed ? (
                              <AlertCircle className="h-5 w-5" aria-hidden="true" />
                            ) : isActive ? (
                              <Loader2
                                className="h-4.5 w-4.5 animate-spin motion-reduce:animate-none"
                                aria-hidden="true"
                              />
                            ) : (
                              <span
                                className="h-2 w-2 rounded-full bg-slate-500"
                                aria-hidden="true"
                              />
                            )}
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="font-display text-[13px] sm:text-[15px] font-black tracking-[0.01em] text-white leading-tight">
                              {s.title}
                            </p>
                            <p
                              className={`mt-0.5 text-[11px] sm:text-[13px] font-bold leading-snug break-words [overflow-wrap:anywhere] transition-colors duration-300 ${
                                isDone
                                  ? 'text-[#39e57b]'
                                  : isFailed
                                    ? 'text-rose-300'
                                    : isActive
                                      ? 'text-sky-200'
                                      : 'text-slate-400'
                              }`}
                            >
                              {subtitleText}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Gradual Continuous Cyan-to-Green Progress Bar */}
            <div
              className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-800/90"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Demo and username-format check progress"
            >
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#00d9ff] via-[#12cc9a] to-[#1fd360] shadow-[0_0_10px_rgba(31,211,96,0.4)]"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>

            {/* Green Glowing CONTINUE Button (or Retry if a check fails) */}
            {hasFailedStep ? (
              <button
                type="button"
                onClick={handleRetry}
                className="font-display mt-3 sm:mt-3.5 min-h-[48px] w-full rounded-2xl border border-rose-400/50 bg-rose-600/85 px-5 py-3.5 text-base font-black tracking-[0.04em] text-white transition-colors hover:bg-rose-500 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
              >
                EDIT USERNAME & RETRY
              </button>
            ) : (
              <button
                type="button"
                disabled={!allStepsDone}
                onClick={handleContinue}
                className="font-display mt-3 sm:mt-3.5 min-h-[48px] w-full rounded-2xl bg-gradient-to-b from-[#25dd68] to-[#15b550] px-5 py-3.5 text-base sm:text-lg font-black tracking-[0.04em] text-white shadow-[0_0_22px_rgba(31,211,96,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] transition-all duration-200 hover:brightness-105 active:translate-y-[1px] cursor-pointer disabled:opacity-45 disabled:shadow-none disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
              >
                {allStepsDone
                  ? 'CONTINUE'
                  : `CHECKING STEP ${Math.min(activeStageIdx + 1, 4)} OF 4...`}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

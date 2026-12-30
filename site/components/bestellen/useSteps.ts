'use client';
// Below 1024 px one step per screen (owner, 2 Dec). The step is in the address (#stap-2), so the browser's back goes one
// step back; a step is never passed while it is not right. From 1024 px the same state is simply not styled: everything
// is open, and nothing is lost when the window is resized.
//
// "Wijzig" on the overview opens a step on top of it in the history. "Verder" and "Terug" both walk back to that same
// overview, so no second copy of it is left behind. How far back it lies is kept with the history entry itself, so it
// also holds after a reload and the browser's own back and forward.
import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { reachableStep, STEPS, type CheckoutForm } from '@/lib/checkout/form';

const WIDE = '(min-width: 64em)'; // 1024 px, as in Checkout.module.css
export const isPhoneFlow = () => !window.matchMedia(WIDE).matches;

/** the step the address asks for; null for another anchor on the page (the skip link) */
function hashStep(): number | null {
  if (!window.location.hash) return 1;
  const x = /^#stap-([1-5])$/.exec(window.location.hash);
  return x ? Number(x[1]) : null;
}
const stepUrl = (n: number) => `${window.location.pathname}${window.location.search}#stap-${n}`;

/**
 * How many entries back the overview is. 0: this entry is the overview's own, but the order is not right yet, so an
 * earlier step stands in for it. null: the step was not opened from the overview.
 */
type Edit = number | null;
const entryEdit = (): Edit => {
  const n: unknown = window.history.state?.trEdit;
  return typeof n === 'number' ? n : null;
};
const entryState = (edit: Edit) => (edit === null ? null : { trEdit: edit });

/** the ids of the step headings, in order */
export const stepHeading = ['h-s2', 'h-sw', 'h-s1', 'h-s3', 'h-s5'];

/** `onBlocked`: the browser's back or forward asked for a later step, but the open one is not right yet */
export function useSteps(form: CheckoutForm, active: boolean, onBlocked: (step: number) => void) {
  const [cur, setCur] = useState(() => reachableStep(hashStep() ?? 1, form));
  const [edit, setEdit] = useState<Edit>(() => (hashStep() === cur ? entryEdit() : null));
  const curRef = useRef(cur);
  const editRef = useRef(edit);
  const formRef = useRef(form);
  const activeRef = useRef(active);
  /** this page's steps in the history */
  const stack = useRef<number[]>([cur]);
  /** on the way back to the overview: the browser answers a moment later */
  const returning = useRef(false);

  useEffect(() => {
    formRef.current = form;
    activeRef.current = active;
  });

  /** draws a step; `move` scrolls to the top and focuses its heading (one step per screen) */
  const show = (wanted: number, move: boolean, values = formRef.current) => {
    const n = reachableStep(wanted, values);
    const standIn = wanted === STEPS && n < STEPS && editRef.current !== null;
    if (n !== (hashStep() ?? n)) window.history.replaceState(entryState(standIn ? 0 : null), '', stepUrl(n));
    stack.current[stack.current.length - 1] = n;
    curRef.current = n;
    editRef.current = entryEdit();
    flushSync(() => {
      setCur(n);
      setEdit(editRef.current);
    });
    if (move && isPhoneFlow()) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.getElementById(stepHeading[n - 1])?.focus({ preventScroll: true });
    }
  };

  const go = (n: number, from: Edit = null) => {
    if (n === curRef.current) return;
    window.history.pushState(entryState(from), '', stepUrl(n));
    stack.current.push(n);
    show(n, true);
  };

  /** back to the overview the step was opened from */
  const toOverview = (back: number) => {
    if (!back || window.history.length <= back) {
      show(STEPS, true);
      return;
    }
    returning.current = true;
    stack.current.length = Math.max(1, stack.current.length - back);
    window.history.go(-back);
  };

  const showRef = useRef(show);
  const blockedRef = useRef(onBlocked);
  useEffect(() => {
    showRef.current = show;
    blockedRef.current = onBlocked;
  });

  useEffect(() => {
    // an address that asked for a step further than allowed is put right
    const wanted = hashStep();
    if (wanted !== null && wanted !== curRef.current) window.history.replaceState(null, '', stepUrl(curRef.current));
    const onPop = () => {
      const known = returning.current;
      returning.current = false;
      const asked = hashStep();
      if (asked === null || !activeRef.current) return;
      const n = entryEdit() === 0 ? STEPS : asked;
      const s = stack.current;
      if (known) s[s.length - 1] = n;
      else if (s.length > 1 && s[s.length - 2] === n) s.pop();
      else s.push(n);
      const was = curRef.current;
      const blocked = n !== was && reachableStep(n, formRef.current) === was;
      showRef.current(n, n !== was && !blocked);
      if (blocked) blockedRef.current(was);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // One step per screen: every step opens at its top, also with the browser's back. The browser would put the page back
  // where that step was left, so it is told not to, for as long as the steps are on the screen.
  useEffect(() => {
    if (!active) return;
    const wide = window.matchMedia(WIDE);
    const apply = () => {
      window.history.scrollRestoration = wide.matches ? 'auto' : 'manual';
    };
    apply();
    if (!wide.matches && hashStep() !== null) window.scrollTo({ top: 0, behavior: 'instant' });
    wide.addEventListener('change', apply);
    return () => {
      wide.removeEventListener('change', apply);
      window.history.scrollRestoration = 'auto';
    };
  }, [active]);

  return {
    cur,
    /** opened with "Wijzig": "Terug" and "Verder" lead back to the overview */
    editing: !!edit,
    show,
    /** the open step is right: the next one, or back to the overview after "Wijzig" */
    forward(calendarFirst: boolean) {
      if (returning.current) return;
      const n = curRef.current;
      const from = editRef.current;
      if (from === null) go(Math.min(STEPS, n + 1));
      // a Saturday was just cleared: the calendar first, the overview after it
      else if (n === 1 && calendarFirst) go(2, from + 1);
      else toOverview(from);
    },
    /** "Wijzig" on the overview */
    edit(n: number) {
      go(n, 1);
    },
    /** "Terug", in the order of the steps */
    previous() {
      const n = curRef.current;
      if (n <= 1) return;
      const s = stack.current;
      if (s.length > 1 && s[s.length - 2] === n - 1) window.history.back();
      else go(n - 1);
    },
  };
}

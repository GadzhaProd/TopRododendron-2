'use client';
// Below 1024 px one step per screen (owner, 2 Dec). The step is in the address (#stap-2), so the browser's back goes one
// step back; a step is never passed while it is not right. From 1024 px the same state is simply not styled: everything
// is open, and nothing is lost when the window is resized.
import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { reachableStep, STEPS, type CheckoutForm } from '@/lib/checkout/form';

export const isPhoneFlow = () => !window.matchMedia('(min-width: 1024px)').matches;

/** the step the address asks for; null for another anchor on the page (the skip link) */
function hashStep(): number | null {
  if (!window.location.hash) return 1;
  const x = /^#stap-([1-5])$/.exec(window.location.hash);
  return x ? Number(x[1]) : null;
}
const stepUrl = (n: number) => `${window.location.pathname}${window.location.search}#stap-${n}`;

/** the ids of the step headings, in order */
export const stepHeading = ['h-s2', 'h-sw', 'h-s1', 'h-s3', 'h-s5'];

export function useSteps(form: CheckoutForm, active: boolean) {
  const [cur, setCur] = useState(() => reachableStep(hashStep() ?? 1, form));
  const curRef = useRef(cur);
  const formRef = useRef(form);
  const activeRef = useRef(active);
  /** this page's steps in the history */
  const stack = useRef<number[]>([cur]);
  /** the overview to return to after "Wijzig" */
  const back = useRef(0);

  useEffect(() => {
    formRef.current = form;
    activeRef.current = active;
  });

  /** draws a step; `move` scrolls to the top and focuses its heading (one step per screen) */
  const show = (wanted: number, move: boolean, values = formRef.current) => {
    const n = reachableStep(wanted, values);
    if (n !== (hashStep() ?? n)) window.history.replaceState(null, '', stepUrl(n));
    stack.current[stack.current.length - 1] = n;
    curRef.current = n;
    flushSync(() => setCur(n));
    if (move && isPhoneFlow()) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.getElementById(stepHeading[n - 1])?.focus({ preventScroll: true });
    }
  };

  const go = (n: number) => {
    if (n === curRef.current) return;
    window.history.pushState(null, '', stepUrl(n));
    stack.current.push(n);
    show(n, true);
  };

  const showRef = useRef(show);
  useEffect(() => {
    showRef.current = show;
  });

  useEffect(() => {
    // an address that asked for a step further than allowed is put right
    const wanted = hashStep();
    if (wanted !== null && wanted !== curRef.current) window.history.replaceState(null, '', stepUrl(curRef.current));
    const onPop = () => {
      const n = hashStep();
      if (n === null || !activeRef.current) return;
      const s = stack.current;
      if (s.length > 1 && s[s.length - 2] === n) s.pop();
      else s.push(n);
      if (n !== curRef.current) showRef.current(n, true);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  return {
    cur,
    show,
    /** "Verder", once the step is right: the next one, or straight back to the overview after "Wijzig" */
    forward(dayDropped: boolean) {
      const n = curRef.current;
      let to = back.current > n ? back.current : n + 1;
      // a Saturday was just cleared: the calendar first, the overview after it
      if (n === 1 && back.current && dayDropped) to = 2;
      else back.current = 0;
      go(Math.min(STEPS, to));
    },
    /** "Wijzig" on the overview */
    edit(n: number) {
      back.current = n < curRef.current ? curRef.current : 0;
      go(n);
    },
    /** "Terug" */
    previous() {
      const n = curRef.current;
      if (n <= 1) return;
      back.current = 0;
      const s = stack.current;
      if (s.length > 1 && s[s.length - 2] === n - 1) window.history.back();
      else go(n - 1);
    },
  };
}

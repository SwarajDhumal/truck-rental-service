import { differenceInCalendarDays, isWithinInterval, parseISO } from 'date-fns';

export function computeSafeToSpend({ pod, transactions, today = new Date() }) {
  const period = {
    start: parseISO(pod.periodStart),
    end: parseISO(pod.periodEnd),
  };
  const daysTotal = Math.max(1, differenceInCalendarDays(period.end, period.start) + 1);
  const daysElapsed = Math.min(daysTotal, Math.max(0, differenceInCalendarDays(today, period.start) + 1));
  const spent = transactions
    .filter(t => isWithinInterval(parseISO(t.date), period))
    .reduce((sum, t) => sum + (t.amount < 0 ? -t.amount : t.amount), 0);
  const burnAllowance = (pod.target * daysElapsed) / daysTotal;
  return Math.round((burnAllowance - spent) * 100) / 100;
}

export function rebalancePods(pods, totalBudget) {
  const totalTargets = pods.reduce((sum, p) => sum + (p.target || 0), 0);
  if (totalTargets <= 0) return pods;
  const scale = totalBudget / totalTargets;
  return pods.map(pod => ({ ...pod, target: Math.round(pod.target * scale * 100) / 100 }));
}
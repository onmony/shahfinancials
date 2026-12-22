export interface SipResult {
  totalInvested: number;
  estimatedReturns: number;
  futureValue: number;
}

export function calcSipFutureValue(monthlySip: number, annualReturnPct: number, years: number): SipResult {
  const p = Math.max(0, monthlySip);
  const y = Math.max(1, Math.round(years));
  const n = y * 12;
  const r = annualReturnPct / 12 / 100;
  const totalInvested = p * n;
  if (r <= 0) {
    return { totalInvested, estimatedReturns: 0, futureValue: totalInvested };
  }
  const fv = p * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
  return {
    totalInvested: Math.round(totalInvested),
    estimatedReturns: Math.round(Math.max(0, fv - totalInvested)),
    futureValue: Math.round(fv),
  };
}

export function calcStepUpSip(
  startingMonthlySip: number,
  annualStepUpPct: number,
  annualReturnPct: number,
  years: number
): SipResult {
  const y = Math.max(1, Math.round(years));
  const r = annualReturnPct / 12 / 100;
  const step = Math.max(0, annualStepUpPct) / 100;
  let corpus = 0;
  let invested = 0;
  let currentMonthly = Math.max(0, startingMonthlySip);
  for (let yr = 0; yr < y; yr++) {
    for (let m = 0; m < 12; m++) {
      invested += currentMonthly;
      corpus = (corpus + currentMonthly) * (1 + r);
    }
    currentMonthly = currentMonthly * (1 + step);
  }
  return {
    totalInvested: Math.round(invested),
    estimatedReturns: Math.round(Math.max(0, corpus - invested)),
    futureValue: Math.round(corpus),
  };
}

export function calcInflatedGoal(todayCost: number, inflationPct: number, years: number): number {
  const y = Math.max(1, Math.round(years));
  return Math.round(Math.max(0, todayCost) * Math.pow(1 + inflationPct / 100, y));
}

export function calcRequiredMonthlySip(targetCorpus: number, annualReturnPct: number, years: number): number {
  const y = Math.max(1, Math.round(years));
  const n = y * 12;
  const r = annualReturnPct / 12 / 100;
  if (targetCorpus <= 0) return 0;
  if (r <= 0) return Math.round(targetCorpus / n);
  const factor = ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
  return Math.round(targetCorpus / factor);
}

export interface DelayScenario {
  delayYears: number;
  remainingYears: number;
  monthlySip: number;
  extraMonthlySip: number;
  totalContribution: number;
  extraTotalContribution: number;
}

export function calcCostOfDelay(
  targetCorpus: number,
  annualReturnPct: number,
  horizonYears: number
): DelayScenario[] {
  const baseYears = Math.max(6, Math.round(horizonYears));
  const baseSip = calcRequiredMonthlySip(targetCorpus, annualReturnPct, baseYears);
  const baseTotal = baseSip * baseYears * 12;
  return [0, 1, 3, 5].map((delay) => {
    const rem = Math.max(1, baseYears - delay);
    const sip = calcRequiredMonthlySip(targetCorpus, annualReturnPct, rem);
    const total = sip * rem * 12;
    return {
      delayYears: delay,
      remainingYears: rem,
      monthlySip: sip,
      extraMonthlySip: Math.max(0, sip - baseSip),
      totalContribution: total,
      extraTotalContribution: Math.max(0, total - baseTotal),
    };
  });
}

export function formatInrCompact(amount: number): string {
  const v = Math.round(amount);
  const abs = Math.abs(v);
  const sign = v < 0 ? "-" : "";
  if (abs >= 10000000) return sign + "Rs " + (abs / 10000000).toFixed(2) + " Cr";
  if (abs >= 100000) return sign + "Rs " + (abs / 100000).toFixed(2) + " L";
  return sign + "Rs " + abs.toLocaleString("en-IN");
}

export function formatInrFull(amount: number): string {
  const v = Math.round(amount);
  const sign = v < 0 ? "-" : "";
  return sign + "Rs " + Math.abs(v).toLocaleString("en-IN");
}
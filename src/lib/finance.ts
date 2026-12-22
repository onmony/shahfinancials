export function calcFutureCost(presentCost: number, inflationPct: number, years: number): number {
  const y = Math.max(1, Math.round(years));
  return Math.round(presentCost * Math.pow(1 + inflationPct / 100, y));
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

export interface GrowthResult {
  futureValue: number;
  totalInvested: number;
  estimatedGain: number;
}

export function calcSipAndLumpsumGrowth(
  monthlySip: number,
  lumpsum: number,
  annualReturnPct: number,
  years: number
): GrowthResult {
  const y = Math.max(1, Math.round(years));
  const n = y * 12;
  const r = annualReturnPct / 12 / 100;

  let sipFv = 0;
  if (monthlySip > 0) {
    sipFv = r <= 0 ? monthlySip * n : monthlySip * (((Math.pow(1 + r, n) - 1) / r) * (1 + r));
  }
  const lumpFv = lumpsum > 0 ? lumpsum * Math.pow(1 + annualReturnPct / 100, y) : 0;

  const futureValue = Math.round(sipFv + lumpFv);
  const totalInvested = Math.round(monthlySip * n + lumpsum);
  const estimatedGain = Math.max(0, futureValue - totalInvested);

  return { futureValue, totalInvested, estimatedGain };
}

export interface SwpResult {
  yearsLasted: number;
  monthsLasted: number;
  perpetual: boolean;
  totalWithdrawn: number;
  endingBalanceAtHorizon: number;
}

export function calcSwp(
  corpus: number,
  monthlyWithdrawal: number,
  annualReturnPct: number,
  horizonYears: number
): SwpResult {
  const maxMonths = Math.max(12, Math.round(horizonYears) * 12);
  const r = annualReturnPct / 12 / 100;
  let balance = Math.max(0, corpus);
  let months = 0;
  let totalWithdrawn = 0;

  for (let m = 1; m <= maxMonths; m++) {
    balance = balance * (1 + r) - monthlyWithdrawal;
    if (balance <= 0) {
      totalWithdrawn += Math.max(0, monthlyWithdrawal + balance);
      balance = 0;
      months = m;
      break;
    }
    totalWithdrawn += monthlyWithdrawal;
    months = m;
  }

  // If still positive at horizon, check if self-sustaining beyond horizon
  const monthlyReturnOnInitial = corpus * r;
  const perpetual = balance > 0 && monthlyReturnOnInitial >= monthlyWithdrawal;

  return {
    yearsLasted: Number((months / 12).toFixed(1)),
    monthsLasted: months,
    perpetual,
    totalWithdrawn: Math.round(totalWithdrawn),
    endingBalanceAtHorizon: Math.round(balance),
  };
}

export function formatInrCompact(amount: number): string {
  const v = Math.round(amount);
  const abs = Math.abs(v);
  const sign = v < 0 ? "-" : "";
  if (abs >= 10000000) return sign + "₹" + (abs / 10000000).toFixed(2) + " Cr";
  if (abs >= 100000) return sign + "₹" + (abs / 100000).toFixed(2) + " L";
  return sign + "₹" + abs.toLocaleString("en-IN");
}

export function formatInrFull(amount: number): string {
  const v = Math.round(amount);
  const sign = v < 0 ? "-" : "";
  return sign + "₹" + Math.abs(v).toLocaleString("en-IN");
}

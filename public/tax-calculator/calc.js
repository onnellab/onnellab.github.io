// Quarterly net profit, margin, tax reserve and take-home for a freelancer.
// Pure arithmetic: no tax rules beyond the reserve rate the visitor chooses,
// plus the published US federal estimated-tax due dates.

export const QUARTERS = [
  { id: 'q1', label: 'Q1', months: 'January – March', month: 3, day: 15, nextYear: false },
  { id: 'q2', label: 'Q2', months: 'April – May', month: 5, day: 15, nextYear: false },
  { id: 'q3', label: 'Q3', months: 'June – August', month: 8, day: 15, nextYear: false },
  { id: 'q4', label: 'Q4', months: 'September – December', month: 0, day: 15, nextYear: true }
];

// US federal estimated tax: a due date that falls on a weekend moves to the
// next weekday. Federal holidays are not modelled; the IRS page is the authority.
export function dueDate(year, quarter) {
  const date = new Date(Date.UTC(quarter.nextYear ? year + 1 : year, quarter.month, quarter.day));
  const day = date.getUTCDay();
  if (day === 6) date.setUTCDate(date.getUTCDate() + 2);
  if (day === 0) date.setUTCDate(date.getUTCDate() + 1);
  return date;
}

export function daysBetween(from, to) {
  const oneDay = 24 * 60 * 60 * 1000;
  const start = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate());
  const end = Date.UTC(to.getUTCFullYear(), to.getUTCMonth(), to.getUTCDate());
  return Math.round((end - start) / oneDay);
}

const round = (value, places) => {
  const factor = 10 ** places;
  return Math.round((value + Number.EPSILON) * factor) / factor;
};

export function summarize({ revenue, expenses, rate }) {
  const gross = Math.max(0, revenue);
  const spend = Math.max(0, expenses);
  const net = gross - spend;
  const ratePct = Math.min(Math.max(rate, 0), 100) / 100;
  const reserveRaw = net > 0 ? net * ratePct : 0;
  const reserve = round(reserveRaw, 2);
  const takeHome = round(net - reserve, 2);
  const margin = gross > 0 ? round((net / gross) * 100, 1) : null;
  const keepPerThousand = gross > 0 ? round((takeHome / gross) * 1000, 2) : null;

  const warnings = [];
  if (gross === 0) {
    warnings.push({ level: 'info', text: 'Enter what you invoiced this quarter to see the figures.' });
  } else if (net < 0) {
    warnings.push({ level: 'warn', text: 'Expenses are higher than revenue, so this quarter made a loss. Nothing is set aside here; a loss can often be carried against other quarters or the year, which is a question for your accountant.' });
  } else if (margin !== null && margin < 25 && net > 0) {
    warnings.push({ level: 'info', text: `A ${margin}% margin leaves little room. Check whether a large expense belongs to this quarter or is a one-off before you price the next one.` });
  }
  if (rate > 45) {
    warnings.push({ level: 'warn', text: `A ${rate}% set-aside is high for most freelancers. If it is deliberate, keep it; if not, check whether you are counting sales tax or VAT, which is not your money.` });
  }

  return {
    gross: round(gross, 2),
    spend: round(spend, 2),
    net: round(net, 2),
    margin,
    rate,
    reserve,
    takeHome,
    keepPerThousand,
    weekly: round(reserve / 13, 2),
    loss: net < 0,
    warnings
  };
}

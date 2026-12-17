import { QUARTERS, dueDate, daysBetween, summarize } from './calc.js';

const $ = (id) => document.getElementById(id);
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 });
const int = new Intl.NumberFormat('en-US');
const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const fmtDate = (date) => `${monthNames[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()}`;

const inputs = {
  year: $('year'),
  quarter: $('quarter'),
  revenue: $('revenue'),
  expenses: $('expenses'),
  rate: $('rate')
};

const THIS_YEAR = new Date().getFullYear();

function initYearOptions() {
  [THIS_YEAR, THIS_YEAR + 1].forEach((year, index) => {
    const option = document.createElement('option');
    option.value = String(year);
    option.textContent = String(year);
    if (index === 0) option.selected = true;
    inputs.year.append(option);
  });
}

function currentQuarterIndex() {
  const month = new Date().getMonth();
  if (month <= 2) return 0;
  if (month <= 4) return 1;
  if (month <= 7) return 2;
  return 3;
}

function render() {
  const revenue = Number(inputs.revenue.value) || 0;
  const expenses = Number(inputs.expenses.value) || 0;
  const rate = Number(inputs.rate.value);
  const year = Number(inputs.year.value);
  const quarter = QUARTERS.find((item) => item.id === inputs.quarter.value) ?? QUARTERS[0];
  const result = summarize({ revenue, expenses, rate: Number.isFinite(rate) ? rate : 25 });

  $('gross').textContent = usd.format(result.gross);
  $('spend').textContent = result.spend > 0 ? `− ${usd.format(result.spend)}` : usd.format(0);
  $('net').textContent = usd.format(result.net);
  $('margin').textContent = result.margin === null ? '—' : `${result.margin.toFixed(1)}%`;
  $('reserve').textContent = usd.format(result.reserve);
  $('reserveLabel').textContent = `at ${result.rate}% of net profit`;
  $('takeHome').textContent = usd.format(result.takeHome);
  $('keepThousand').textContent = result.keepPerThousand === null ? '—' : `${usd.format(result.keepPerThousand)} of every $1,000 invoiced`;
  $('weekly').textContent = usd.format(result.weekly);

  const barTotal = Math.max(result.gross, result.spend + Math.max(result.reserve, 0) + Math.max(result.takeHome, 0), 1);
  const pct = (value) => `${Math.max(0, (value / barTotal) * 100).toFixed(2)}%`;
  $('barSpend').style.width = pct(result.spend);
  $('barReserve').style.width = pct(result.reserve);
  $('barTake').style.width = pct(result.takeHome);
  $('bar').hidden = result.gross === 0;
  $('barSpendLabel').textContent = usd.format(result.spend);
  $('barReserveLabel').textContent = usd.format(result.reserve);
  $('barTakeLabel').textContent = usd.format(result.takeHome);

  const due = dueDate(year, quarter);
  const days = daysBetween(new Date(), due);
  $('dueDate').textContent = fmtDate(due);
  $('dueNote').textContent = `${quarter.label} ${quarter.months}, ${year}`;
  $('daysLeft').textContent = days > 0
    ? `${int.format(days)} days`
    : days === 0 ? 'today' : `${int.format(Math.abs(days))} days ago`;

  const list = $('warnings');
  list.innerHTML = result.warnings.map((warning) => `<li class="w-${warning.level}">${warning.text}</li>`).join('');
  list.hidden = result.warnings.length === 0;

  $('schedule').innerHTML = QUARTERS.map((item) => {
    const date = dueDate(year, item);
    const isCurrent = item.id === quarter.id;
    return `<tr${isCurrent ? ' class="is-current"' : ''}>
      <th scope="row">${item.label}<span>${item.months}</span></th>
      <td>${fmtDate(date)}</td>
      <td>${isCurrent ? 'Selected' : ''}</td>
    </tr>`;
  }).join('');

  $('liveSummary').textContent = `${quarter.label} ${year}: ${usd.format(result.gross)} invoiced, ${usd.format(result.net)} net profit, ${result.margin === null ? '' : result.margin + '% margin, '}${usd.format(result.reserve)} set aside, ${usd.format(result.takeHome)} take-home.`;
}

initYearOptions();
inputs.quarter.value = QUARTERS[currentQuarterIndex()].id;

Object.values(inputs).forEach((field) => {
  field.addEventListener('input', render);
  field.addEventListener('change', render);
});

$('reset').addEventListener('click', () => {
  inputs.revenue.value = '';
  inputs.expenses.value = '';
  inputs.rate.value = '25';
  inputs.year.value = String(THIS_YEAR);
  inputs.quarter.value = QUARTERS[currentQuarterIndex()].id;
  render();
});

render();

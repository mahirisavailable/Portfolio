const SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

/** Format an ISO YYYY-MM-DD string as "Jan 21, 2006" without timezone drift. */
export function formatDate(isoDate) {
  if (typeof isoDate !== 'string') return '';
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(isoDate.trim());
  if (!match) return isoDate;

  const year = match[1];
  const monthName = SHORT_MONTHS[Number(match[2]) - 1];
  const day = Number(match[3]);
  if (!monthName || !day) return isoDate;

  return `${monthName} ${day}, ${year}`;
}

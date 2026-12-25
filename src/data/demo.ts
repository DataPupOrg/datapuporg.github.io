export interface Question {
  label: string;
  ballStart: string;
  steps: string[];
  sql: string;
  columns: [string, string];
  rows: [string, string][];
  duration: string;
}

export const questions: Question[] = [
  {
    label: 'Which toys sold best this month?',
    ballStart: '-170px',
    steps: ['Read the columns of orders', 'Read the columns of toys'],
    sql: `SELECT t.name, SUM(o.quantity) AS sold
FROM orders o
JOIN toys t ON t.id = o.toy_id
WHERE o.placed_at >= '2026-12-01'
GROUP BY t.name
ORDER BY sold DESC LIMIT 3`,
    columns: ['name', 'sold'],
    rows: [
      ['Tennis ball', '412'],
      ['Rope tug', '268'],
      ['Squeaky duck', '195']
    ],
    duration: '7 ms'
  },
  {
    label: 'Average order total by country',
    ballStart: '90px',
    steps: ['Read the columns of orders'],
    sql: `SELECT country,
  ROUND(AVG(total), 2) AS average
FROM orders
GROUP BY country
ORDER BY average DESC LIMIT 3`,
    columns: ['country', 'average'],
    rows: [
      ['Canada', '48.20'],
      ['India', '41.75'],
      ['Germany', '39.10']
    ],
    duration: '5 ms'
  },
  {
    label: 'Which toys are running low?',
    ballStart: '-60px',
    steps: ['Looked up the tables', 'Read the columns of toys'],
    sql: `SELECT name, stock
FROM toys
WHERE stock < 20
ORDER BY stock
LIMIT 3`,
    columns: ['name', 'stock'],
    rows: [
      ['Frisbee', '4'],
      ['Rubber bone', '11'],
      ['Plush fox', '16']
    ],
    duration: '3 ms'
  }
];

const KEYWORD = /^(SELECT|FROM|JOIN|ON|WHERE|GROUP|ORDER|BY|AS|DESC|LIMIT)$/;
const FUNCTION = /^(SUM|AVG|ROUND)$/;

function tokenKind(text: string) {
  if (KEYWORD.test(text)) return 'keyword';
  if (FUNCTION.test(text)) return 'function';
  return /^['\d]/.test(text) ? 'literal' : 'plain';
}

export function highlight(sql: string) {
  const tokens = sql.match(/'[^']*'|\w+|\s+|[^\w\s']+/g) ?? [];
  return tokens.map((text) => ({ text, kind: tokenKind(text) }));
}

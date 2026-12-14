import { check, sleep } from 'k6';
import { load, options } from './site.js';

export { options };

export default function () {
  const { res, doc } = load();
  const headings = doc.find('h2').toArray();
  check(res, {
    'Год в заголовке': () => headings.some(h => /\d+/.test(h.text()) && h.text().includes('2026')),
    'Есть аудит': () => headings.some(h => h.text().includes('аудит')),
  });
  sleep(1);
}

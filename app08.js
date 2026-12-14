import { check, sleep } from 'k6';
import { load, options } from './site.js';

export { options };

export default function () {
  const { res, doc } = load();
  const headings = doc.find('h2').toArray();
  check(res, {
    'Есть API': () => headings.some(h => h.text().includes('API')),
    'Есть тарифы': () => headings.some(h => h.text().includes('Тарифы')),
  });
  sleep(1);
}

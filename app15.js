import { check, sleep } from 'k6';
import { load, options } from './site.js';

export { options };

export default function () {
  const { res, doc } = load();
  const cards = doc.find('.service-card').toArray();
  check(res, {
    'Пять сервисов': () => cards.length === 5,
    'База данных': () => cards.some(c => c.text().includes('База данных')),
    'Время отклика': () => cards.some(c => /\d+\s*мс/.test(c.text())),
  });
  sleep(1);
}

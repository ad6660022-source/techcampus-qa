import { check, sleep } from 'k6';
import { load, options } from './site.js';

export { options };

export default function () {
  const { res, doc } = load();
  check(res, {
    'Сервисы первыми': () => doc.find('h2').eq(0).text().includes('Сервисы'),
    'Год во втором заголовке': () => doc.find('h2').eq(1).text().includes('2026'),
  });
  sleep(1);
}

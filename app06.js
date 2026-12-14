import { check, sleep } from 'k6';
import { load, options } from './site.js';

export { options };

export default function () {
  const { res, doc } = load();
  check(res, {
    'Один h1': () => doc.find('h1').size() === 1,
    'Длина h1': () => doc.find('h1').text().trim().length > 10,
  });
  sleep(1);
}

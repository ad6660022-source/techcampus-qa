import { check, sleep } from 'k6';
import { load, options } from './site.js';

export { options };

export default function () {
  const { res, doc } = load();
  check(res, {
    '200 OK': (r) => r.status === 200,
    'HTML': (r) => /text\/html/i.test(r.headers['Content-Type'] || ''),
    'Четыре h2': () => doc.find('h2').size() === 4,
  });
  sleep(1);
}

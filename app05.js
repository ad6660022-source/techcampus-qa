import { check, sleep } from 'k6';
import { load, options } from './site.js';

export { options };

export default function () {
  const { res } = load();
  check(res, {
    '200 OK': (r) => r.status === 200,
    'HTML': (r) => /text\/html/i.test(r.headers['Content-Type'] || ''),
    'Без Fatal Error': (r) => !r.body?.includes('Fatal Error'),
    'Без Undefined': (r) => !r.body?.includes('Undefined'),
  });
  sleep(1);
}

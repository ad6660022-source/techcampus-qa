import { check, sleep } from 'k6';
import { load, options } from './site.js';

export { options };

export default function () {
  const { res } = load();
  check(res, {
    '200 OK': (r) => r.status === 200,
    'Быстрее секунды': (r) => r.timings.duration < 1000,
    'Cache-Control': (r) => Boolean(r.headers['Cache-Control']),
  });
  sleep(1);
}

import { check, sleep } from 'k6';
import { load, options } from './site.js';

export { options };

export default function () {
  const { res } = load('nonexistent-page-404', 404);
  check(res, {
    '404 Not Found': (r) => r.status === 404,
    'Нет ошибки сервера': (r) => r.status !== 500,
    'Быстрее секунды': (r) => r.timings.duration < 1000,
  });
  sleep(1);
}

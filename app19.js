import { check, sleep } from 'k6';
import { load, options } from './site.js';

export { options };

export default function () {
  const { res, doc } = load('?mode=audit');
  check(res, {
    '200 OK': (r) => r.status === 200,
    'HTML': (r) => /text\/html/i.test(r.headers['Content-Type'] || ''),
    'Одна таблица': () => doc.find('table').size() === 1,
    'Заголовок': () => doc.find('h1').size() === 1,
  });
  sleep(1);
}

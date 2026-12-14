import { check, sleep } from 'k6';
import { load, options } from './site.js';

export { options };

export default function () {
  const { res, doc } = load();
  check(res, {
    'Четыре ссылки': () => doc.find('nav a').size() === 4,
    'Первая ссылка': () => doc.find('nav a').eq(0).attr('href') === '#services',
  });
  sleep(1);
}

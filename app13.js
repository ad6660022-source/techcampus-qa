import { check, sleep } from 'k6';
import { load, options } from './site.js';

export { options };

export default function () {
  const { res, doc } = load();
  check(res, {
    'Версия указана': () => /\d+/.test(doc.find('#version-number').text()),
    'Число студентов': () => /\d+/.test(doc.find('#students-count').text()),
    'Учебный год': () => doc.find('#footer-year').text().trim() === '2026',
  });
  sleep(1);
}

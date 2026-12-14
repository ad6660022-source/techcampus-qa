import { check, sleep } from 'k6';
import { load, options } from './site.js';

export { options };

export default function () {
  const { res, doc } = load();
  check(res, {
    'Один #main-title': () => doc.find('#main-title').size() === 1,
    'Один #start-btn': () => doc.find('#start-btn').size() === 1,
    'Один #footer-year': () => doc.find('#footer-year').size() === 1,
  });
  sleep(1);
}

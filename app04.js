import { check, sleep } from 'k6';
import { load, options } from './site.js';

export { options };

export default function () {
  const { res, doc } = load();
  check(res, {
    'Название сервиса': () => doc.find('title').text().includes('TechCampus'),
    'Год': () => doc.find('title').text().includes('2026'),
  });
  sleep(1);
}

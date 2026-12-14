import { check, sleep } from 'k6';
import { load, options } from './site.js';

export { options };

export default function () {
  const { res, doc } = load();
  check(res, {
    '200 OK': (r) => r.status === 200,
    'HTML': (r) => /text\/html/i.test(r.headers['Content-Type'] || ''),
    'Заголовок TechCampus': () => doc.find('h1').text().includes('TechCampus'),
  });
  sleep(1);
}

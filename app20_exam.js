import { check, sleep } from 'k6';
import { load, options } from './site.js';

export { options };

export default function () {
  const { res, doc } = load();
  const headings = doc.find('h2').toArray();
  check(res, {
    '200 OK': (r) => r.status === 200,
    'HTML': (r) => /text\/html/i.test(r.headers['Content-Type'] || ''),
    'Быстрее секунды': (r) => r.timings.duration < 1000,
    'Заголовок TechCampus': () => doc.find('h1').text().includes('TechCampus'),
    'Мониторинг и цифры': () => headings.some(h => h.text().includes('Мониторинг') && /\d+/.test(h.text())),
    'Тариф Про': () => parseInt(doc.find('#price-pro').text(), 10) === 4500,
    'Пять сервисов': () => doc.find('.service-card').size() === 5,
    'Поле почты': () => doc.find('#user-email').size() === 1,
  });
  sleep(1);
}

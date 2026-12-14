import { check, sleep } from 'k6';
import { load, options } from './site.js';

export { options };

export default function () {
  const { res, doc } = load();
  check(res, {
    'Сайт доступен': () => doc.find('#status-badge').text().includes('ONLINE'),
    'Адрес поддержки': () => doc.find('#support-email').text().includes('@'),
    'Кнопка проверки': () => doc.find('#start-btn').text().includes('проверку'),
  });
  sleep(1);
}

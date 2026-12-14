import { check, sleep } from 'k6';
import { load, options } from './site.js';

export { options };

export default function () {
  const { res, doc } = load();
  check(res, {
    'Поле почты': () => doc.find('#user-email').size() === 1,
    'Тип email': () => doc.find('#user-email').attr('type') === 'email',
    'Отправка заявки': () => doc.find('#send-request-btn').text().includes('Отправить заявку'),
  });
  sleep(1);
}

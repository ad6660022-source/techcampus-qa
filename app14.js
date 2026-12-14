import { check, sleep } from 'k6';
import { load, options } from './site.js';

export { options };

export default function () {
  const { res, doc } = load();
  const basic = parseInt(doc.find('#price-basic').text(), 10);
  const pro = parseInt(doc.find('#price-pro').text(), 10);
  check(res, {
    'Базовый тариф': () => basic === 1500,
    'Тариф Про': () => pro === 4500,
    'Разница цен': () => pro > basic,
  });
  sleep(1);
}

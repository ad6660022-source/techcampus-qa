import { check, sleep } from 'k6';
import { load, options } from './site.js';

export { options };

export default function () {
  const { res } = load();
  check(res, {
    'Более 3000 байт': (r) => Number(r.headers['Content-Length']) > 3000 || (r.body || '').length > 3000,
    'TechCampus': (r) => r.body?.includes('TechCampus'),
    'PostgreSQL': (r) => r.body?.includes('PostgreSQL'),
  });
  sleep(1);
}

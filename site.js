import http from 'k6/http';
import { parseHTML } from 'k6/html';

export const options = { thresholds: { checks: ['rate==1'], http_req_failed: ['rate==0'] } };

export function load(path = '', status = 200) {
  const base = (__ENV.URL || 'https://ad6660022-source.github.io/techcampus-qa/').replace(/\/+$/, '');
  const res = http.get(base + '/' + path, { responseCallback: http.expectedStatuses(status) });
  return { res, doc: parseHTML(res.body || '') };
}

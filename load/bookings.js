import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 10,
  duration: '30s',
  thresholds: { http_req_failed: ['rate<0.01'], http_req_duration: ['p(95)<500'] },
};

export default function () {
  const res = http.post(
    `${__ENV.BASE_URL || 'http://localhost:3000'}/api/bookings`,
    JSON.stringify({ name: 'Load Test', phone: '+92 300 0000000', date: '2030-01-15' }),
    { headers: { 'content-type': 'application/json' } },
  );
  check(res, { 'status is 201': (r) => r.status === 201 });
  sleep(1);
}

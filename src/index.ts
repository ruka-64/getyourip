import { Hono } from 'hono';
import { getConnInfo } from 'hono/bun';

const app = new Hono();

app.get('/', (c) => {
  const i = getConnInfo(c);
  return c.text(i.remote.address ?? 'unknown ip');
});

export default {
  port: process.env.PORT ?? 3000,
  fetch: app.fetch,
};

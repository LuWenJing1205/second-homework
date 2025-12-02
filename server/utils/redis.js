// server/utils/redis.js
import { createClient } from 'redis';

const client = createClient({
  url: 'redis://127.0.0.1:6379'
});

client.on('error', (err) => {
  console.warn('Redis 错误:', err.message);
});

await client.connect().catch(() => {});

export default client;
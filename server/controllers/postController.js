// server/controllers/postController.js
import db from '../utils/database.js';
import redis from '../utils/redis.js';

const CACHE_KEY = 'posts';
const CACHE_TTL = 300;

function formatDate(date) {
  if (!date) return '';
  return date.toISOString().split('T')[0];
}

// 获取所有文章
export async function getPosts() {
  try {
    const cached = await redis.get(CACHE_KEY);
    if (cached) return JSON.parse(cached);
  } catch (err) {
    console.warn('Redis get failed:', err.message);
  }

  const [rows] = await db.execute(
    'SELECT id, title, content, date FROM posts ORDER BY date DESC'
  );

  const formatted = rows.map(p => ({ ...p, date: formatDate(p.date) }));
  
  redis.setEx(CACHE_KEY, CACHE_TTL, JSON.stringify(formatted)).catch(console.warn);
  return formatted;
}

// 获取单篇文章
export async function getPostById(id) {
  const [rows] = await db.execute(
    'SELECT id, title, content, date FROM posts WHERE id = ?',
    [id]
  );
  if (rows.length === 0) return null;
  const post = rows[0];
  return { ...post, date: formatDate(post.date) };
}

// 创建文章
export async function createPost({ title, content, date }) {
  const insertDate = date || new Date().toISOString().split('T')[0];
  const [result] = await db.execute(
    'INSERT INTO posts (title, content, date) VALUES (?, ?, ?)',
    [title, content, insertDate]
  );

  redis.del(CACHE_KEY).catch(console.warn); // 清缓存

  return getPostById(result.insertId);
}

// 更新文章
export async function updatePost(id, { title, content, date }) {
  const updateDate = date || new Date().toISOString().split('T')[0];
  const [result] = await db.execute(
    'UPDATE posts SET title = ?, content = ?, date = ? WHERE id = ?',
    [title, content, updateDate, id]
  );

  if (result.affectedRows === 0) return null;

  redis.del(CACHE_KEY).catch(console.warn);
  return getPostById(id);
}

// 删除文章
export async function deletePost(id) {
  const [result] = await db.execute('DELETE FROM posts WHERE id = ?', [id]);
  
  if (result.affectedRows === 0) return null;

  redis.del(CACHE_KEY).catch(console.warn);
  return true;
}
// 通过 slug 获取文章
export async function getPostBySlug(slug) {
  const [rows] = await db.execute(
    'SELECT id, title, content, date, slug FROM posts WHERE slug = ?',
    [slug]
  );
  if (rows.length === 0) return null;
  const post = rows[0];
  return { ...post, date: formatDate(post.date) };
}

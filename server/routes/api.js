// server/routes/api.js
import { Router } from 'express';
import {
  getPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost
} from '../controllers/postController.js';
import { generateContent } from '../controllers/aiController.js';

const router = Router();

router.post('/ai/generate', generateContent);

// GET /api/posts —— 获取所有文章
router.get('/posts', async (req, res) => {
  try {
    const posts = await getPosts();
    res.json(posts);
  } catch (err) {
    console.error('获取文章失败:', err);
    res.status(500).json({ error: '服务器内部错误' });
  }
});

// POST /api/posts —— 创建新文章
router.post('/posts', async (req, res) => {
  const { title, content, date } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: '标题和内容不能为空' });
  }

  try {
    const newPost = await createPost({ title, content, date });
    res.status(201).json(newPost);
  } catch (err) {
    console.error('创建文章失败:', err);
    res.status(500).json({ error: '创建文章失败' });
  }
});

// GET /api/posts/:id —— 获取单篇文章
router.get('/posts/:id', async (req, res) => {
  const { id } = req.params;
  if (!/^\d+$/.test(id)) {
    return res.status(400).json({ error: 'ID 必须是数字' });
  }

  try {
    const post = await getPostById(id);
    if (!post) {
      return res.status(404).json({ error: '文章未找到' });
    }
    res.json(post);
  } catch (err) {
    console.error('获取文章失败:', err);
    res.status(500).json({ error: '服务器内部错误' });
  }
});

// PUT /api/posts/:id —— 更新文章
router.put('/posts/:id', async (req, res) => {
  const { id } = req.params;
  const { title, content, date } = req.body;

  if (!/^\d+$/.test(id)) {
    return res.status(400).json({ error: 'ID 必须是数字' });
  }
  if (!title || !content) {
    return res.status(400).json({ error: '标题和内容不能为空' });
  }

  try {
    const updated = await updatePost(id, { title, content, date });
    if (!updated) {
      return res.status(404).json({ error: '文章未找到' });
    }
    res.json(updated);
  } catch (err) {
    console.error('更新文章失败:', err);
    res.status(500).json({ error: '更新失败' });
  }
});

// DELETE /api/posts/:id —— 删除文章
router.delete('/posts/:id', async (req, res) => {
  const { id } = req.params;
  if (!/^\d+$/.test(id)) {
    return res.status(400).json({ error: 'ID 必须是数字' });
  }

  try {
    const deleted = await deletePost(id);
    if (!deleted) {
      return res.status(404).json({ error: '文章未找到' });
    }
    res.status(204).send(); // 成功删除，无返回内容
  } catch (err) {
    console.error('删除文章失败:', err);
    res.status(500).json({ error: '删除失败' });
  }
});

export default router;
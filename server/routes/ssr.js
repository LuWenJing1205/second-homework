import express from 'express';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import {render} from '../../dist/server/entry-server.js';
import { getPosts, getPostBySlug } from '../controllers/postController.js';

const router = express.Router();

// SSR 首页
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const posts = await getPosts(page, limit);

    const html = renderToString(
      React.createElement(
        StaticRouter,
        { location: "/" },
        React.createElement(App, {
          posts: posts.posts,
          total: posts.total
        })
      )
    );

    res.send(`
      <!DOCTYPE html>
      <html lang="zh-CN">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>我的博客</title>
        <link rel="stylesheet" href="/static/css/style.css">
        <script src="/assets/client.js" defer></script>
        <script>
          window.__INITIAL_STATE__ = ${JSON.stringify({
            posts: posts.posts,
            total: posts.total
          })};
        </script>
      </head>
      <body>
        <div id="root">${html}</div>
      </body>
      </html>
    `);
  } catch (error) {
    console.error('SSR 错误:', error);
    res.render('fallback');
  }
});

// SSR 文章详情页
router.get('/posts/:slug', async (req, res) => {
  try {
    const post = await getPostBySlug(req.params.slug);
    if (!post) return res.status(404).send('<h1>404 Not Found</h1>');

    const html = renderToString(
      React.createElement(
        StaticRouter,
        { location: `/posts/${req.params.slug}` },
        React.createElement(App, { post })
      )
    );

    res.send(`
      <!DOCTYPE html>
      <html lang="zh-CN">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${post.title}</title>
        <meta name="description" content="${post.excerpt}">
        <link rel="stylesheet" href="/static/css/style.css">
        <script src="/assets/client.js" defer></script>
        <script>
          window.__INITIAL_STATE__ = ${JSON.stringify({ post })};
        </script>
      </head>
      <body>
        <div id="root">${html}</div>
      </body>
      </html>
    `);
  } catch (error) {
    console.error('SSR 错误:', error);
    res.render('fallback');
  }
});

export default router;

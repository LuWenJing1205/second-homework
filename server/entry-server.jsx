// server/entry-server.jsx
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from '../client/src/pages/App.jsx';
import { getPosts } from './controllers/postController.js';

export async function render(url) {
  const posts = await getPosts();

  // 渲染 React 组件
  const appHtml = renderToString(
    <StaticRouter location={url}>
      <App initialPosts={posts} />
    </StaticRouter>
  );

  // 将 posts 序列化为全局变量
  const serializedPosts = JSON.stringify(posts)
    .replace(/</g, '\\u003c') // 防止 XSS
    .replace(/\\/g, '\\\\');

  return {
    appHtml,
    serializedPosts
  };
}
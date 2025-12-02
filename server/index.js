// server/index.js
import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { render } from '../dist/server/entry-server.js';
import apiRoutes from './routes/api.js';



// 获取当前文件的绝对路径
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 构建产物的绝对路径（从 server/ 目录向上找）
const CLIENT_DIST = path.resolve(__dirname, '../dist/client');
const SERVER_DIST = path.resolve(__dirname, '../dist/server');

console.log(' 检查路径:');
console.log('CLIENT_DIST:', CLIENT_DIST);
console.log('SERVER_DIST:', SERVER_DIST);
console.log('client exists:', fs.existsSync(CLIENT_DIST));
console.log('server exists:', fs.existsSync(SERVER_DIST));

const app = express();

app.use(express.json());

app.use('/api', apiRoutes);

// 提供静态资源
const ASSETS_DIR = path.resolve(CLIENT_DIST, 'assets');
console.log('ASSETS_DIR:', ASSETS_DIR); 
console.log('ASSETS_DIR exists:', fs.existsSync(ASSETS_DIR));


app.use('/assets', express.static(ASSETS_DIR, {
  setHeaders: (res) => {
    // 强缓存1年
    res.set('Cache-Control', 'public, max-age=31536000, immutable');
  }
}));

// SSR 路由
app.get('*', async (req, res) => {
  try {
        const { appHtml, serializedPosts, serializedPost } = await render(req.url);

    // 读取模板 HTML
    const template = fs.readFileSync(
      path.resolve('./dist/client/index.html'),
      'utf-8'
    );

    // 注入数据和 HTML
    const html = template
      .replace('<!--app-html-->', appHtml)
      .replace(
        '<!--hydration-data-->',
        `<script>
          window.__INITIAL_POSTS__ = ${serializedPosts};
          window.__INITIAL_POST__ = ${serializedPost};
        </script>`
      );


    res.setHeader('Content-Type', 'text/html');
    res.send(html);
  } catch (err) {
    console.error('SSR Error:', err);
    res.status(500).send('Server Error');
  }
});
// 启动服务器
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
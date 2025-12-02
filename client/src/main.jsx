// client/src/main.jsx
import './blog.css';
import { hydrateRoot } from 'react-dom/client';
import {
  createBrowserRouter,
  RouterProvider,
  Outlet
} from 'react-router-dom';
import App from './pages/App.jsx';
import Admin from './pages/Admin.jsx';
import PostDetail from './pages/PostDetail.jsx'; 

// 获取服务端注入的初始数据
const initialPosts = window.__INITIAL_POSTS__ || [];


// 创建路由
const router = createBrowserRouter([
  {
    path: '/',
    element: <App initialPosts={initialPosts} />,
  },
  {
    path: '/post/:id',
    element: <PostDetail />,
  },
  {
    path: '/admin',
    element: <Admin />,
  },
]);

// 渲染路由
hydrateRoot(document.getElementById('root'), <RouterProvider router={router} />);
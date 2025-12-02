// client/src/components/PostList.jsx
import { useEffect, useState } from 'react';

export default function PostList({ posts = [], total }) {
  const limit = 5;
  const totalPages = Math.ceil(total / limit);

  // 客户端 hydration 后，从 URL 读取当前页（仅客户端）
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    // 只在客户端运行
    const urlParams = new URLSearchParams(window.location.search);
    const page = parseInt(urlParams.get('page')) || 1;
    setCurrentPage(page);
  }, []);

  if (!posts.length) {
    return <p className="no-posts">暂无文章</p>;
  }

  return (
    <>
      <div className="space-y-16">
        {posts.map(post => (
          <article key={post.id} className="post group">
            <h2 className="post-title">{post.title}</h2>
            <div className="post-meta mt-2 text-sm text-gray-500">
              <time>{post.date}</time>
              <span className="mx-2">·</span>
              <span>{Math.ceil(post.content.split(/\s+/).length / 200)} 分钟阅读</span>
            </div>
            <div className="post-content mt-4 text-gray-700">
              {post.content.length > 150 ? post.content.substring(0, 150) + '...' : post.content}
            </div>
            <a href={`/post/${post.slug || post.id}`} className="read-more">
              阅读全文 →
            </a>
          </article>
        ))}
      </div>
    </>
  );
}
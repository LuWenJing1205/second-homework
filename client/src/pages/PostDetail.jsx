// client/src/pages/PostDetail.jsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function PostDetail() {
  const { id } = useParams(); // 从 URL 获取文章 ID
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPost = async () => {
      try {
        const res = await fetch(`/api/posts/${id}`);
        if (!res.ok) {
          throw new Error('文章不存在');
        }
        const data = await res.json();
        setPost(data);
      } catch (err) {
        console.error(err);
        alert('文章加载失败');
        navigate('/'); // 跳回首页
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadPost();
    }
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="container">
        <p className="no-posts">加载中...</p>
      </div>
    );
  }

  if (!post) {
    return null; // 已在错误时跳转
  }

  return (
    <div className="container">
      <article className="post">
        <h1 className="post-title">{post.title}</h1>
        <div className="post-meta">
          <time>{post.date}</time>
        </div>
        <div className="post-content" style={{ whiteSpace: 'pre-wrap' }}>
          {post.content}
        </div>
        <a href="/" className="read-more">← 返回首页</a>
      </article>
    </div>
  );
}
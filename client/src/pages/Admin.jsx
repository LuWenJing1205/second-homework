// client/src/pages/Admin.jsx
import { useState, useEffect } from 'react';
import PostForm from '../components/PostForm.jsx';

export default function Admin() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingPost, setEditingPost] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchPosts = async () => {
    try {
      const res = await fetch('/api/posts');
      const data = await res.json();
      setPosts(data);
    } catch (err) {
      alert('加载失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleSave = async (postData) => {
    try {
      const url = editingPost ? `/api/posts/${editingPost.id}` : '/api/posts';
      const method = editingPost ? 'PUT' : 'POST';
      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postData),
      });
      setShowForm(false);
      setEditingPost(null);
      fetchPosts();
    } catch (err) {
      alert('保存失败');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('确定删除？')) return;
    await fetch(`/api/posts/${id}`, { method: 'DELETE' });
    fetchPosts();
  };

  const startEdit = (post) => {
    setEditingPost(post);
    setShowForm(true);
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1 style={{ fontSize: '1.8rem', marginBottom: '1.5rem' }}>文章管理</h1>

      <button
        onClick={() => {
          setEditingPost(null);
          setShowForm(!showForm);
        }}
        style={{
          marginBottom: '1.5rem',
          padding: '0.5rem 1rem',
          backgroundColor: '#28a745',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        {showForm ? '取消' : '新建文章'}
      </button>

      {showForm && (
        <div style={{ marginBottom: '2rem', padding: '1.5rem', border: '1px solid #ddd', borderRadius: '8px' }}>
          <PostForm
            initialData={editingPost}
            onSubmit={handleSave}
            onCancel={() => {
              setShowForm(false);
              setEditingPost(null);
            }}
          />
        </div>
      )}

      {loading ? (
        <p>加载中...</p>
      ) : (
        <div>
          {posts.map((post) => (
            <div key={post.id} style={{ padding: '1rem', border: '1px solid #eee', marginBottom: '0.75rem', borderRadius: '6px' }}>
              <strong>{post.title}</strong> ({post.date})
              <p style={{ marginTop: '0.5rem', fontSize: '0.95rem', color: '#555' }}>{post.content.substring(0, 100)}...</p>
              <div style={{ marginTop: '0.5rem' }}>
                <button
                  onClick={() => startEdit(post)}
                  style={{ marginRight: '0.5rem', color: '#007bff', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  编辑
                </button>
                <button
                  onClick={() => handleDelete(post.id)}
                  style={{ color: '#dc3545', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  删除
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: '2rem' }}>
        <a href="/" style={{ color: '#007bff', textDecoration: 'underline' }}>← 返回首页</a>
      </div>
    </div>
  );
}
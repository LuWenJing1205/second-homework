// client/src/pages/App.jsx
import PostList from '../components/PostList.jsx';

export default function App({ initialPosts = [] }) {
  return (
    <div>
      <header className="header">
        <h1>我的博客</h1>
        <p>分享技术、思考与生活点滴</p>

        {/*  右上角「管理」入口 */}
        <a
          href="/admin"
          style={{
            position: 'absolute',
            top: '1.5rem',
            right: '1.5rem',
            fontSize: '0.9rem',
            color: '#007bff',
            textDecoration: 'underline',
            fontWeight: '600'
          }}
        >
          管理
        </a>
      </header>

      <main className="container">
        <PostList posts={initialPosts} />
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} 我的博客
      </footer>
    </div>
  );
}
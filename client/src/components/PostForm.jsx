// client/src/components/PostForm.jsx
import { useState } from 'react';

export default function PostForm({ initialData = null, onSubmit, onCancel }) {
  const [title, setTitle] = useState(initialData?.title || '');
  const [content, setContent] = useState(initialData?.content || '');
  const [date, setDate] = useState(initialData?.date || new Date().toISOString().split('T')[0]);
  const [keywords, setKeywords] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      alert('标题和内容不能为空');
      return;
    }
    onSubmit({ title, content, date });
  };


  const handleGenerateWithAI = async () => {
  if (!title.trim()) {
    alert('请先输入文章标题');
    return;
  }

  try {
    const res = await fetch('/api/ai/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, keywords, type: 'content' })
    });

    const data = await res.json();
    if (data.content) {
      setContent(data.content);
    } else {
      alert('AI 返回内容为空');
    }
  } catch (error) {
    console.error('AI生成失败:', error);
    alert('AI 生成失败，请检查网络或稍后重试');
  }
};

 return (
  <form onSubmit={handleSubmit} className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-md space-y-6">
    {/* 标题与关键词 */}
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-gray-800 mb-2">文章标题</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          placeholder="请输入文章标题"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-800 mb-2">关键词（可选）</label>
        <input
          type="text"
          value={keywords}
          onChange={(e) => setKeywords(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          placeholder="例如：快乐，幸福"
        />
      </div>
    </div>

    {/* 日期 */}
    <div>
      <label className="block text-sm font-semibold text-gray-800 mb-2">发布日期</label>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
      />
    </div>

    {/* 内容 */}
    <div>
      <label className="block text-sm font-semibold text-gray-800 mb-2">文章内容</label>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows="8"
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
        placeholder="在这里撰写你的文章内容..."
        required
      />
    </div>

    {/* 操作按钮 */}
    <div className="flex flex-wrap gap-3 pt-2">
      <button
        type="submit"
        className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition shadow-sm"
      >
        {initialData ? '更新文章' : '发布文章'}
      </button>

      {onCancel && (
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition"
        >
          取消
        </button>
      )}

      <button
        type="button"
        onClick={handleGenerateWithAI}
        className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-medium rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition shadow-sm"
      >
         AI 生成内容
      </button>
    </div>
  </form>
);
}
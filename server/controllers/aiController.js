// server/controllers/aiController.js
import axios from 'axios';

const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';
const API_KEY = process.env.OPENAI_API_KEY;

export async function generateContent(req, res) {
  try {
    // 安全获取 body，防止 undefined
    const body = req.body || {};
    const { title = '', keywords = '', type = 'content', tone = 'professional' } = body;

    console.log('收到请求 body:', req.body);
    console.log('body 类型:', typeof req.body);

    // 校验必要字段
    if (!title?.trim() && !keywords?.trim()) {
      return res.status(400).json({ error: '标题或关键词不能为空' });
    }


    // 构造 prompt
    let prompt;
    if (type === 'outline') {
      prompt = `请为文章《${title}》（关键词：${keywords}）生成一个详细的大纲，包含引言、3-5个主要部分、总结。`;
    } else if (type === 'excerpt') {
      prompt = `请为文章《${title}》写一段100字左右的摘要，关键词：${keywords}。`;
    } else {
      prompt = `你是一位专业的内容创作者，请根据以下信息生成一篇完整的中文文章：标题：${title} 关键词：${keywords} 风格：${tone} 要求：内容详实、逻辑清晰、语言流畅，不少于300字。`;
    }

    // 如果没有 API Key，回退到模拟
    if (!API_KEY) {
      console.warn('OPENAI_API_KEY 未设置，使用模拟数据');
      return simulateAIContent(title, keywords, type, tone, res);
    }

    // 调用 OpenAI
    const response = await axios.post(
      OPENAI_API_URL,
      {
        model: 'gpt-3.5-turbo', 
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 800,
        temperature: 0.7
      },
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          'Content-Type': 'application/json'
        },
        timeout: 20000
      }
    );

    const content = response.data.choices[0].message.content.trim();

    res.json({
      content,
      suggestions: generateContentSuggestions(title, keywords)
    });
  } catch (error) {
    console.error('OpenAI 调用失败:', error.response?.data || error.message);
    
    // 出错时自动降级到模拟
    console.warn('降级到模拟 AI 内容');
    const safeTitle = req.body?.title || '未命名文章';
    const safeKeywords = req.body?.keywords || '';
    const safeType = req.body?.type || 'content';
    const safeTone = req.body?.tone || '专业';

    simulateAIContent(safeTitle, safeKeywords, safeType, safeTone, res);
  }
}

// 模拟函数（保持不变）
function simulateAIContent(title, keywords, type, tone, res) {
  const typeText = { content: '文章', outline: '大纲', excerpt: '摘要' }[type] || '内容';
  let keywordText = '';
  if (keywords?.trim()) {
    keywordText = `（关键词：${keywords}）`;
  }

  const content = `【模拟】这是为《${title}》生成的${typeText}${keywordText}（风格：${tone}）。...`;
  
  res.json({
    content,
    suggestions: [
      { type: 'title', suggestion: `深入解析：${title}`, confidence: 0.85 }
    ]
  });
}

function generateContentSuggestions(title, keywords) {
  return [
    { type: 'title', suggestion: `${title}完全指南`, confidence: 0.85 },
    { type: 'keyword', suggestion: `${keywords}应用场景`, confidence: 0.7 }
  ];
}
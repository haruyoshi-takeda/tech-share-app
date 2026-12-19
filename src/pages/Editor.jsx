import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { useAuth } from '../contexts/AuthContext';

const API_URL = import.meta.env.VITE_API_URL;

export default function Editor() {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const { user } = useAuth();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }

    if (isEditMode) {
      fetch(`${API_URL}/articles/${id}`)
        .then(response => response.json())
        .then(data => {
          if (data.author !== user.name) {
            navigate('/');
            return;
          }

          setTitle(data.title);
          setContent(data.content);
        });
    } else {
      setTitle('');
      setContent('');
    }
  }, [id, isEditMode, user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) return;

    const articleData = {
      title,
      content,
      author: user.name,
      createdAt: isEditMode
        ? undefined
        : new Date().toISOString().slice(0, 10)
    };

    const url = isEditMode
      ? `${API_URL}/articles/${id}`
      : `${API_URL}/articles`;

    const method = isEditMode ? 'PATCH' : 'POST';

    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(articleData)
    });

    if (response.ok) {
      navigate('/');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">
          {isEditMode ? '記事の編集' : '新規記事作成'}
        </h1>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {isEditMode ? '更新する' : '投稿する'}
        </button>
      </div>

      <input
        type="text"
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="記事のタイトル"
        className="w-full p-3 border rounded mb-4"
        required
      />

      <div className="grid grid-cols-2 gap-4">
        <textarea
          value={content}
          onChange={e => setContent(e.target.value)}
          placeholder="マークダウンで本文を入力..."
          className="w-full h-[600px] p-4 border rounded resize-none"
          required
        />

        <div className="bg-white border rounded p-4 h-[600px] overflow-auto prose max-w-none">
          {content ? (
            <ReactMarkdown>{content}</ReactMarkdown>
          ) : (
            <p className="text-gray-400">プレビュー領域</p>
          )}
        </div>
      </div>
    </form>
  );
}

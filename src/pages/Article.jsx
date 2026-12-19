import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { useAuth } from '../contexts/AuthContext';

const API_URL = import.meta.env.VITE_API_URL;

export default function Article() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/articles/${id}`)
      .then(response => response.json())
      .then(data => setArticle(data));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('この記事を削除しますか？')) return;

    await fetch(`${API_URL}/articles/${id}`, {
      method: 'DELETE'
    });

    navigate('/');
  };

  if (!article) {
    return <p>読み込み中...</p>;
  }

  return (
    <>
      <Link to="/" className="inline-block text-blue-600 hover:underline mb-4">
        ← 記事一覧へ戻る
      </Link>

      <div className="bg-white p-8 rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-4">
          {article.title}
        </h1>

        <div className="flex justify-between items-center border-b pb-4 mb-6">
          <p className="text-sm text-gray-500">
            {article.author} ・ {article.createdAt}
          </p>

          {user && user.name === article.author && (
            <div className="flex gap-2">
              <Link
                to={`/edit/${article.id}`}
                className="border border-blue-500 text-blue-500 px-3 py-1 rounded"
              >
                編集
              </Link>

              <button
                onClick={handleDelete}
                className="border border-red-500 text-red-500 px-3 py-1 rounded"
              >
                削除
              </button>
            </div>
          )}
        </div>

        <div className="prose max-w-none">
          <ReactMarkdown>{article.content}</ReactMarkdown>
        </div>
      </div>
    </>
  );
}

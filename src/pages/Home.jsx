import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSearch } from '../hooks/useSearch';

const API_URL = import.meta.env.VITE_API_URL;

export default function Home() {
  const [articles, setArticles] = useState([]);

  const { searchQuery, setSearchQuery, filteredArticles } = useSearch(articles);

  useEffect(() => {
    fetch(`${API_URL}/articles`)
      .then(response => response.json())
      .then(data => setArticles(data));
  }, []);

  return (
    <div>
      <input
        type="text"
        placeholder="記事を検索..."
        value={searchQuery}
        onChange={e => setSearchQuery(e.target.value)}
        className="w-full md:w-1/2 p-3 border rounded-lg mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredArticles.map(article => (
          <Link
            to={`/articles/${article.id}`}
            key={article.id}
            className="block bg-white p-6 rounded-lg shadow hover:shadow-md transition"
          >
            <h2 className="text-xl font-bold mb-2 text-gray-800">
              {article.title}
            </h2>

            <p className="text-gray-500 text-sm mb-4">
              {article.author} ・ {article.createdAt}
            </p>

            <p className="text-gray-600 line-clamp-3">
              {article.content}
            </p>
          </Link>
        ))}

        {filteredArticles.length === 0 && (
          <p className="text-gray-500">
            記事が見つかりません。
          </p>
        )}
      </div>
    </div>
  );
}
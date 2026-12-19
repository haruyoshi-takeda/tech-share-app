import { useState, useMemo } from 'react';

export function useSearch(articles) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = useMemo(() => {
    const query = searchQuery.toLowerCase();

    return articles.filter(article =>
      article.title.toLowerCase().includes(query) ||
      article.content.toLowerCase().includes(query)
    );
  }, [articles, searchQuery]);

  return { searchQuery, setSearchQuery, filteredArticles };
}
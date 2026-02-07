import React, { useState } from "react";
import BlogCard from "./BlogCard";
import ReactMarkdown from "react-markdown";
import post1 from "../posts/post1.txt";
import post2 from "../posts/post2.txt";

const posts = [
  {
    id: 1,
    title: "My First Blog",
    date: "2026-02-06",
    tags: ["React", "Markdown"],
    snippet: "This is my first markdown-powered blog post exploring React features!",
    content: post1,
  },
  {
    id: 2,
    title: "Second Post",
    date: "2026-02-05",
    tags: ["Frontend"],
    snippet: "Another exciting blog post about frontend development.",
    content: post2,
  },
  // Add more for pagination test
  {
    id: 3,
    title: "React Hooks Guide",
    date: "2026-02-04",
    tags: ["React", "Hooks"],
    snippet: "Deep dive into useState and useEffect.",
    content: "# React Hooks\nSimple guide to hooks.",
  },
  {
    id: 4,
    title: "CSS Grid Tips",
    date: "2026-02-03",
    tags: ["CSS"],
    snippet: "Master CSS Grid for layouts.",
    content: "# CSS Grid\nUse grid-template-columns.",
  },
];

export default function BlogPage() {
  const [selectedPost, setSelectedPost] = useState(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const perPage = 6;
  const filteredPosts = posts.filter(p => 
    p.title.toLowerCase().includes(search.toLowerCase()) || 
    p.snippet.toLowerCase().includes(search.toLowerCase())
  );
  const totalPages = Math.ceil(filteredPosts.length / perPage);
  const paginatedPosts = filteredPosts.slice((page-1)*perPage, page*perPage);

  if (selectedPost) {
    return (
      <div className="blog-full">
        <button className="back-btn" onClick={() => setSelectedPost(null)}>
          ← Back to Blog
        </button>
        <ReactMarkdown>{selectedPost.content}</ReactMarkdown>
      </div>
    );
  }

  return (
    <div className="blog-container">
      <div className="search-section">
        <input 
          type="text" 
          placeholder="Search posts..." 
          value={search} 
          onChange={(e) => {setSearch(e.target.value); setPage(1);}}
          className="search-input"
        />
      </div>
      <div className="blog-list">
        {paginatedPosts.map((p) => (
          <BlogCard key={p.id} {...p} onClick={() => setSelectedPost(p)} />
        ))}
      </div>
      {totalPages > 1 && (
        <div className="pagination">
          <button onClick={() => setPage(Math.max(1, page-1))} disabled={page === 1}>Prev</button>
          <span>Page {page} of {totalPages}</span>
          <button onClick={() => setPage(Math.min(totalPages, page+1))} disabled={page === totalPages}>Next</button>
        </div>
      )}
    </div>
  );
}

import React from "react";


export default function BlogCard({ title, date, tags, snippet, onClick }) {
  return (
    <div className="blog-card" onClick={onClick}>
      <h2>{title}</h2>
      <p className="date">{date}</p>
      <p className="snippet">{snippet}</p>
      <div className="tags">
        {tags.map((tag, i) => (
          <span key={i} className="tag">{tag}</span>
        ))}
      </div>
    </div>
  );
}

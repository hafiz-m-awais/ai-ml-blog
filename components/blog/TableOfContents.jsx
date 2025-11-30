'use client';

import { useEffect, useState } from 'react';

export default function TableOfContents({ content }) {
  const [headings, setHeadings] = useState([]);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    // Extract headings from content
    const regex = /^#{2,3}\s+(.+)$/gm;
    const matches = [...content.matchAll(regex)];
    
    const tocHeadings = matches.map((match, index) => {
      const level = match[0].split('#').length - 1;
      const text = match[1].trim();
      const id = text.toLowerCase().replace(/[^\w]+/g, '-');
      
      return { id, text, level };
    });

    setHeadings(tocHeadings);

    // Observe heading visibility
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-100px 0px -66%' }
    );

    tocHeadings.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [content]);

  if (headings.length === 0) return null;

  return (
    <div className="sticky top-24">
      <h4 className="font-bold text-gray-900 dark:text-white mb-4">
        Table of Contents
      </h4>
      <nav className="space-y-2">
        {headings.map((heading) => (
          <a
            key={heading.id}
            href={`#${heading.id}`}
            className={`block text-sm transition-colors ${
              heading.level === 3 ? 'pl-4' : ''
            } ${
              activeId === heading.id
                ? 'text-primary-600 dark:text-primary-400 font-medium'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
          >
            {heading.text}
          </a>
        ))}
      </nav>
    </div>
  );
}

'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

// Custom heading with anchor
function Heading({ level, children, ...props }) {
  const id = children?.toString().toLowerCase().replace(/[^\w]+/g, '-');
  const Tag = `h${level}`;

  return (
    <Tag id={id} className="scroll-mt-24" {...props}>
      {children}
    </Tag>
  );
}

// Custom image with caption
function CustomImage({ src, alt, caption, ...props }) {
  return (
    <figure className="my-8">
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={675}
        className="rounded-lg w-full h-auto"
        {...props}
      />
      {caption && <figcaption className="image-caption">{caption}</figcaption>}
    </figure>
  );
}

// Callout component
function Callout({ type = 'info', children }) {
  const styles = {
    info: 'bg-blue-50 dark:bg-blue-900/20 border-blue-500 text-blue-900 dark:text-blue-100',
    warning: 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-500 text-yellow-900 dark:text-yellow-100',
    error: 'bg-red-50 dark:bg-red-900/20 border-red-500 text-red-900 dark:text-red-100',
    success: 'bg-green-50 dark:bg-green-900/20 border-green-500 text-green-900 dark:text-green-100',
  };

  return (
    <div className={`p-4 my-4 border-l-4 rounded ${styles[type]}`}>
      {children}
    </div>
  );
}

// Mermaid diagram
function MermaidDiagram({ chart }) {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) {
      mermaid.initialize({ startOnLoad: true, theme: 'neutral' });
      mermaid.contentLoaded();
    }
  }, []);

  return (
    <div className="mermaid my-8" ref={ref}>
      {chart}
    </div>
  );
}

// Code block with copy button
function CodeBlock({ children, className, ...props }) {
  const language = className?.replace('language-', '') || 'text';

  return (
    <div className="relative group">
      <pre className={className} {...props}>
        <code>{children}</code>
      </pre>
    </div>
  );
}

const MDXComponents = {
  h1: (props) => <Heading level={1} {...props} />,
  h2: (props) => <Heading level={2} {...props} />,
  h3: (props) => <Heading level={3} {...props} />,
  h4: (props) => <Heading level={4} {...props} />,
  img: CustomImage,
  Image: CustomImage,
  Callout,
  MermaidDiagram,
  code: CodeBlock,
  pre: CodeBlock,
};

export default MDXComponents;

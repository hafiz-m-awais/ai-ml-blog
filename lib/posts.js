import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';

const postsDirectory = path.join(process.cwd(), 'content/posts');

export function getAllPosts() {
  const fileNames = fs.readdirSync(postsDirectory);
  const allPosts = fileNames
    .filter((fileName) => fileName.endsWith('.mdx'))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx$/, '');
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);

      return {
        slug,
        content,
        frontmatter: {
          ...data,
          readingTime: readingTime(content).text,
        },
      };
    });

  return allPosts.sort((a, b) => {
    const dateA = new Date(a.frontmatter.date);
    const dateB = new Date(b.frontmatter.date);
    return dateB - dateA;
  });
}

export function getPostBySlug(slug) {
  const fullPath = path.join(postsDirectory, `${slug}.mdx`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  return {
    slug,
    content,
    frontmatter: {
      ...data,
      readingTime: readingTime(content).text,
    },
  };
}

export function getPostsByCategory(category) {
  const allPosts = getAllPosts();
  return allPosts.filter((post) => post.frontmatter.category === category);
}

export function getPostsByTag(tag) {
  const allPosts = getAllPosts();
  return allPosts.filter((post) => post.frontmatter.tags?.includes(tag));
}

export function getAllCategories() {
  const allPosts = getAllPosts();
  const categories = new Set(allPosts.map((post) => post.frontmatter.category));
  return Array.from(categories);
}

export function getAllTags() {
  const allPosts = getAllPosts();
  const tags = new Set();
  allPosts.forEach((post) => {
    post.frontmatter.tags?.forEach((tag) => tags.add(tag));
  });
  return Array.from(tags);
}

export function getRelatedPosts(slug, limit = 3) {
  const currentPost = getPostBySlug(slug);
  const allPosts = getAllPosts();
  
  const related = allPosts
    .filter((post) => post.slug !== slug)
    .filter((post) => {
      // Same category or shared tags
      if (post.frontmatter.category === currentPost.frontmatter.category) {
        return true;
      }
      const sharedTags = post.frontmatter.tags?.filter((tag) =>
        currentPost.frontmatter.tags?.includes(tag)
      );
      return sharedTags && sharedTags.length > 0;
    })
    .slice(0, limit);

  return related;
}

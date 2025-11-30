import Fuse from 'fuse.js';

export function createSearchIndex(posts) {
  const options = {
    keys: ['frontmatter.title', 'frontmatter.description', 'frontmatter.tags', 'content'],
    threshold: 0.3,
    includeScore: true,
  };

  return new Fuse(posts, options);
}

export function searchPosts(fuse, query) {
  if (!query || query.trim() === '') {
    return [];
  }

  const results = fuse.search(query);
  return results.map((result) => result.item);
}

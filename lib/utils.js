import { clsx } from 'clsx';

export function cn(...inputs) {
  return clsx(inputs);
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w ]+/g, '')
    .replace(/ +/g, '-');
}

export const CATEGORIES = {
  'data-science': {
    name: 'Data Science',
    description: 'Explore data analysis, visualization, and statistical modeling',
    color: 'bg-blue-500',
  },
  'machine-learning': {
    name: 'Machine Learning',
    description: 'Learn ML algorithms, models, and best practices',
    color: 'bg-green-500',
  },
  'deep-learning': {
    name: 'Deep Learning',
    description: 'Deep dive into neural networks and advanced architectures',
    color: 'bg-purple-500',
  },
  'generative-ai': {
    name: 'Generative AI',
    description: 'Discover the latest in generative models and LLMs',
    color: 'bg-pink-500',
  },
  'mlops': {
    name: 'MLOps',
    description: 'Master ML deployment, monitoring, and operations',
    color: 'bg-orange-500',
  },
  'python': {
    name: 'Python',
    description: 'Python programming tips, tricks, and tutorials',
    color: 'bg-yellow-500',
  },
};

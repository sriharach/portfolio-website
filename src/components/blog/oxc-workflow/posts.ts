export type BlogPost = {
  slug: string
  title: string
  category: string
  summary: string
  readingTime: string
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'oxc-workflow',
    title: 'High-Level Workflow of Oxc',
    category: 'Developer Tools',
    summary:
      'Understand how source code moves through parsing, semantic analysis, linting, formatting, and production tooling in the Oxc ecosystem.',
    readingTime: '23/11/2026',
  },
]

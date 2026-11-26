import ArticlePage from '@/components/blog/oxc-workflow/ArticlePage'
import { blogPosts } from '@/components/blog/oxc-workflow/posts'

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export default function Article() {
  return <ArticlePage />
}

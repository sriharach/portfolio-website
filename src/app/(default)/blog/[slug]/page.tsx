import { NextIntlClientProvider } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import messages from '../../../../../messages/en.json'
import ArticlePage from '@/components/blog/oxc-workflow/ArticlePage'
import { blogPosts } from '@/components/blog/oxc-workflow/posts'
import Layout from '@/components/modules/layouts/Layout'

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export default function Article() {
  setRequestLocale('en')

  return (
    <NextIntlClientProvider locale='en' messages={messages}>
      <Layout>
        <ArticlePage />
      </Layout>
    </NextIntlClientProvider>
  )
}

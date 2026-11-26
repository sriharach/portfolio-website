'use client'

import { useTranslations } from 'next-intl'
import { FiArrowUpRight } from 'react-icons/fi'
import { Link } from '@/i18n/routing'
import styled from './blog.module.css'
import { blogPosts } from './oxc-workflow/posts'

export default function BlogPage() {
  const t = useTranslations('blog')

  return (
    <section aria-labelledby='blog-title' className={styled['blog-page']}>
      <div className={styled['blog-container']}>
        <header className={styled['blog-heading']}>
          <p className={styled['blog-eyebrow']}>{t('eyebrow')}</p>
          <h1 className={styled['blog-title']} id='blog-title'>
            {t('title')}
          </h1>
          <p className={styled['blog-description']}>{t('description')}</p>
        </header>

        <div className={styled['post-list']}>
          {blogPosts.map((post) => (
            <article className={styled['post-card']} key={post.slug}>
              <div className={styled['post-meta']}>
                <span>{post.category}</span>
                <span aria-hidden='true'>/</span>
                <span>{post.readingTime}</span>
              </div>
              <h2 className={styled['post-title']}>{post.title}</h2>
              <p className={styled['post-summary']}>{post.summary}</p>
              <Link
                className={styled['post-link']}
                href={`/blog/${post.slug}`}
                aria-label={`${t('readPost')}: ${post.title}`}
              >
                {t('readPost')}
                <FiArrowUpRight aria-hidden='true' />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
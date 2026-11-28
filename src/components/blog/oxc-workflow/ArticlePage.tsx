'use client'

import { FiArrowLeft } from 'react-icons/fi'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/routing'
import styled from '../blog.module.css'
import { blogPosts } from './posts'

const ArticlePage = () => {
  const t = useTranslations('blog')
  const post = blogPosts[0]

  return (
    <article className={styled['article-page']}>
      <div className={styled['article-shell']}>
        <header className={styled['article-header']}>
          <Link className={styled['back-link']} href='/blog'>
            <FiArrowLeft aria-hidden='true' />
            {t('backToBlog')}
          </Link>
          <p className={styled['article-category']}>{post.category}</p>
          <h1 className={styled['article-title']}>{post.title}</h1>
          <p className={styled['article-deck']}>{post.summary}</p>
          <div className={styled['article-meta']}>
            <span>{post.readingTime}</span>
          </div>
        </header>

        <div className={styled['article-layout']}>
          <aside className={styled['article-toc']}>
            <p>{t('articleContents')}</p>
            <nav aria-label={t('articleContents')}>
              <a href='#what-is-oxc'>What Is Oxc?</a>
              <a href='#workflow'>Workflow Overview</a>
              <a href='#discover'>Discover Files</a>
              <a href='#parser'>Parser</a>
              <a href='#semantic'>Semantic Analysis</a>
              <a href='#linting'>Oxlint and Rules</a>
              <a href='#diagnostics'>Diagnostics and Fixes</a>
              <a href='#formatting'>Oxfmt</a>
              <a href='#build'>Transformer and Minifier</a>
            </nav>
          </aside>

          <div className={styled['article-body']}>
            <section id='what-is-oxc'>
              <h2>What Is Oxc?</h2>
              <p>
                Oxc is a set of tools for processing JavaScript and TypeScript code.
                It is not a single command that performs every task. It is a
                collection of components with different responsibilities, including
                parsing, semantic analysis, linting, formatting, transformation, and
                minification.
              </p>
              <p>
                Developers can use only the components they need or combine several
                components into a pipeline for a build tool or a custom ecosystem.
              </p>
            </section>

            <section id='workflow'>
              <h2>Workflow Overview</h2>
              <p>
                Source code begins as plain text. Before analysis or transformation,
                the tools must convert that code into a structured representation that
                can be understood in terms of language syntax.
              </p>
              <figure className={styled['workflow-diagram']}>
                <div className={styled['workflow-track']}>
                  <h3 className={styled['workflow-track-title']}>
                    <span>01</span> Oxlint
                  </h3>
                  <ol className={`${styled['workflow-steps']} ${styled['workflow-analysis']}`}>
                    <li><span>01</span><strong>Source files</strong></li>
                    <li><span>02</span><strong>Parse syntax into an AST</strong></li>
                    <li>
                      <span>03</span>
                      <strong>Semantic analysis</strong>
                      <small>When needed</small>
                    </li>
                    <li><span>04</span><strong>Apply Oxlint rules</strong></li>
                    <li><span>05</span><strong>Diagnostics and suggested fixes</strong></li>
                  </ol>
                </div>

                <div className={styled['workflow-track']}>
                  <h3 className={styled['workflow-track-title']}>
                    <span>02</span> Formatting
                  </h3>
                  <ol className={`${styled['workflow-steps']} ${styled['workflow-formatting']}`}>
                    <li><span>01</span><strong>Oxfmt</strong></li>
                    <li><span>02</span><strong>Produce formatted source</strong></li>
                  </ol>
                </div>

                <div className={styled['workflow-track']}>
                  <h3 className={styled['workflow-track-title']}>
                    <span>03</span> Production
                  </h3>
                  <ol className={`${styled['workflow-steps']} ${styled['workflow-production']}`}>
                    <li><span>01</span><strong>Transformer</strong></li>
                    <li><span>02</span><strong>Target-specific JavaScript</strong></li>
                    <li><span>03</span><strong>Minify</strong></li>
                    <li><span>04</span><strong>Final production code</strong></li>
                  </ol>
                </div>

                <figcaption className={styled['workflow-caption']}>
                  These are separate tool pipelines. Oxlint does not automatically run
                  Oxfmt, the Transformer, or the Minifier.
                </figcaption>
              </figure>
            </section>

            <section id='discover'>
              <h2>1. Discover Files and Load Configuration</h2>
              <p>
                Oxlint starts by determining which files to inspect and which rules to
                apply. It loads ignore patterns, overrides, plugins, rule options, and
                settings from the effective configuration.
              </p>
              <p>
                The lint result depends on the tool version, target files, and effective
                configuration used in the current working directory.
              </p>
            </section>

            <section id='parser'>
              <h2>2. Parser</h2>
              <p>
                The parser reads source code and converts it into an Abstract Syntax
                Tree, or AST. The AST represents declarations, expressions, statements,
                and functions as structures tools can inspect.
              </p>
              <p>
                It also preserves source locations so diagnostics can point to precise
                positions in the original file.
              </p>
            </section>

            <section id='semantic'>
              <h2>3. Semantic Analysis</h2>
              <p>
                When validation needs more context than the AST alone provides, semantic
                analysis adds scopes, declarations, and references. This helps rules
                determine which scope a variable belongs to and what each name refers to.
              </p>
              <p>
                Semantic analysis is not full type checking. It provides language meaning
                and contextual relationships without necessarily validating every value type.
              </p>
            </section>

            <section id='linting'>
              <h2>4. Oxlint and Rules</h2>
              <p>
                Each Oxlint rule performs a specific check against the AST or semantic
                information. Rules may validate syntax or local semantics, detect unused
                bindings or invalid patterns, enforce conventions, or understand framework context.
              </p>
              <p>
                Rules need different kinds of information. Some inspect the AST directly,
                while others require scope or symbol tracking.
              </p>
            </section>

            <section id='diagnostics'>
              <h2>5. Diagnostics and Fixes</h2>
              <p>
                When a problem is found, Oxlint creates a diagnostic containing the rule,
                severity, file, source position, and explanatory message. A rule may also
                provide a suggested fix or an automatic fix.
              </p>
              <div className={styled['callout']}>
                <strong>Review fixes</strong>
                <p>
                  A fix should be reviewed before it is applied because code changes may
                  affect the behavior of the program.
                </p>
              </div>
            </section>

            <section id='formatting'>
              <h2>6. Oxfmt</h2>
              <p>
                Oxfmt formats source code consistently by managing indentation, spacing,
                line breaks, and other stylistic details. It improves readability and
                reduces formatting differences between developers.
              </p>
              <p>
                Formatting is separate from linting. Running Oxlint does not necessarily
                format the files automatically.
              </p>
            </section>

            <section id='build'>
              <h2>7. Transformer and Minifier</h2>
              <p>
                During a production build, code may pass through a transformation pipeline
                for a specific runtime target. A transformer converts syntax or language
                features into a compatible representation. A minifier then removes unnecessary
                content and restructures code to reduce output size.
              </p>
            </section>

            <section className={styled['takeaways']}>
              <h2>Key Takeaways</h2>
              <ul>
                <li>Oxc is a tool ecosystem, not a single command.</li>
                <li>The parser converts source text into an AST.</li>
                <li>Semantic analysis adds scope, symbol, and reference context.</li>
                <li>Oxlint is a linting layer that applies rules and generates diagnostics.</li>
                <li>Oxfmt formats source code.</li>
                <li>Transformers and minifiers belong to the build pipeline.</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </article>
  )
}

export default ArticlePage

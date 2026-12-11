import { Children, isValidElement, type ReactNode } from 'react'
import ReactMarkdown, { type Components } from 'react-markdown'
import { looksLikeAsciiArt, parseAsciiDiagram } from '../utils/asciiDiagram'
import { CustomDiagram } from './CustomDiagram'
import { Diagram } from './Diagram'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import { Link } from 'react-router-dom'

// Guide files link to each other as "07_Phase_A_Architecture_Vision.md". Those
// become in-app routes; "#anchor" links scroll within the page (a plain hash
// link would fight HashRouter); everything else opens in a new tab.
const components: Components = {
  a({ href = '', children, node: _node, ...rest }) {
    const local = href.match(/^(?:\.\/)?(\d{2}_[^/#)]+)\.md(?:#(.+))?$/)
    if (local) {
      const to = `/topics/${local[1]}${local[2] ? `?section=${encodeURIComponent(local[2])}` : ''}`
      return <Link to={to}>{children}</Link>
    }
    // App routes written in guide text, e.g. [Glossary](/glossary)
    if (/^\/(?!\/)/.test(href)) return <Link to={href}>{children}</Link>
    if (href.startsWith('#')) {
      return (
        <a
          href={href}
          onClick={(e) => {
            e.preventDefault()
            document.getElementById(decodeURIComponent(href.slice(1)))?.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          {children}
        </a>
      )
    }
    return (
      <a href={href} target="_blank" rel="noreferrer" {...rest}>
        {children}
      </a>
    )
  },
  pre({ children, node: _node, ...rest }) {
    // ASCII-art blocks in the guide are redrawn as proper diagrams; real code stays as code.
    const code = Children.toArray(children)[0]
    if (isValidElement<{ className?: string; children?: ReactNode }>(code)) {
      const text = String(code.props.children ?? '')
      const lang = /language-(\S+)/.exec(code.props.className ?? '')?.[1]
      if (lang === 'diagram') return <CustomDiagram source={text} />
      if (!lang && looksLikeAsciiArt(text)) {
        const diagram = parseAsciiDiagram(text)
        if (diagram) return <Diagram diagram={diagram} />
      }
    }
    return <pre {...rest}>{children}</pre>
  },
  table({ children, node: _node, ...rest }) {
    return (
      <div className="my-6 overflow-x-auto rounded-md border border-line">
        <table {...rest}>{children}</table>
      </div>
    )
  },
}

export function Markdown({ children }: { children: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]} components={components}>
      {children}
    </ReactMarkdown>
  )
}

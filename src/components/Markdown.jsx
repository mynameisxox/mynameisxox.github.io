import ReactMarkdown from 'react-markdown'
import rehypeRaw from 'rehype-raw'

/* The writeups are this site's own files, so their HTML (images, audio) is trusted. */
export default function Markdown({ children, className = 'article' }) {
  return (
    <div className={className}>
      <ReactMarkdown rehypePlugins={[rehypeRaw]}>{children}</ReactMarkdown>
    </div>
  )
}

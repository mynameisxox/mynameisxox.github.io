/*
 * Writeups are the Markdown files in src/content/writeups, written in Obsidian.
 * Each starts with its properties (frontmatter):
 *
 *   ---
 *   title: Where Was Chine
 *   event: Midnight CTF 2026
 *   date: 2026-03-15
 *   topics:
 *     - Social media
 *   lang: en
 *   ---
 *
 * What comes before the first `---` line of the body is the challenge, shown
 * in its own box when it holds the statement in a code block. A `FLAG:` heading
 * becomes the hidden flag at the end of the page.
 */

const files = import.meta.glob('../content/writeups/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
})

const ASSETS = '/writeups/assets/'
const WORDS_PER_MINUTE = 220

function parseFrontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!match) return { data: {}, body: text }

  const data = {}
  let listKey = null
  for (const line of match[1].split(/\r?\n/)) {
    const item = line.match(/^\s+-\s+(.*)$/)
    if (item && listKey) {
      data[listKey].push(unquote(item[1]))
      continue
    }
    const pair = line.match(/^([\w-]+):\s*(.*)$/)
    if (!pair) continue
    const [, key, value] = pair
    if (value === '') {
      data[key] = []
      listKey = key
    } else if (value.startsWith('[') && value.endsWith(']')) {
      data[key] = value.slice(1, -1).split(',').map((v) => unquote(v.trim())).filter(Boolean)
      listKey = null
    } else {
      data[key] = unquote(value)
      listKey = null
    }
  }
  return { data, body: text.slice(match[0].length) }
}

function unquote(value) {
  return value.replace(/^["'](.*)["']$/, '$1')
}

function escapeAttribute(value) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

/*
 * Obsidian's embeds, `![[file.png]]`, `![[file.png|400]]` (a width),
 * `![[file.png|400x300]]` or `![[file.png|Some description]]` (alt text),
 * turned into the HTML they stand for.
 */
function resolveEmbeds(markdown) {
  return markdown.replace(/!\[\[(.*?)\]\]/g, (_, inner) => {
    const [name, ...options] = inner.split('|').map((part) => part.trim())
    const src = ASSETS + encodeURI(name)

    if (/\.(wav|mp3|ogg|m4a)$/i.test(name)) {
      return `<audio src="${src}" controls preload="metadata"></audio>`
    }

    let width = ''
    let height = ''
    let alt = ''
    for (const option of options) {
      const size = option.match(/^(\d+)(?:x(\d+))?$/)
      if (size) {
        width = size[1]
        height = size[2] ?? ''
      } else {
        alt = option
      }
    }
    const style = [width && `width:${width}px`, height && `height:${height}px`].filter(Boolean).join(';')
    return `<img src="${src}" alt="${escapeAttribute(alt || 'Screenshot')}" loading="lazy"${style ? ` style="${style}"` : ''}>`
  })
}

/* `#### FLAG: \`…\`` (or FLAGS), at any heading level. */
const FLAG = /^#{1,6}\s*FLAGS?\s*:\s*`([^`]+)`\s*$/im

function splitChallenge(body) {
  const lines = body.split('\n')
  let inFence = false
  for (let i = 0; i < lines.length; i++) {
    if (/^\s*```/.test(lines[i])) inFence = !inFence
    if (!inFence && /^-{3,}\s*$/.test(lines[i])) {
      return { head: lines.slice(0, i).join('\n').trim(), rest: lines.slice(i + 1).join('\n').trim() }
    }
  }
  return { head: '', rest: body.trim() }
}

/* A statement quoted in a plain code block reads as text once out of it. */
function unwrapPlainFences(markdown) {
  return markdown.replace(/^```[ \t]*\r?\n([\s\S]*?)\r?\n```[ \t]*$/gm, '$1')
}

function countWords(markdown) {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length
}

function toWriteup(path, raw) {
  const slug = path.split('/').pop().replace(/\.md$/, '')
  const { data, body } = parseFrontmatter(raw)

  const flagMatch = body.match(FLAG)
  const withoutFlag = flagMatch ? body.replace(FLAG, '') : body
  const { head, rest } = splitChallenge(withoutFlag)
  const challengeIsQuoted = /^```[ \t]*$/m.test(head)

  const challenge = challengeIsQuoted ? resolveEmbeds(unwrapPlainFences(head)) : null
  const content = resolveEmbeds(challengeIsQuoted || !head ? rest : `${head}\n\n---\n\n${rest}`)

  return {
    slug,
    title: data.title || slug.replace(/[_-]+/g, ' '),
    event: data.event || '',
    date: data.date || '',
    topics: Array.isArray(data.topics) ? data.topics : data.topics ? [data.topics] : [],
    lang: data.lang || 'en',
    challenge,
    content,
    flag: flagMatch ? flagMatch[1] : null,
    minutes: Math.max(1, Math.round(countWords(body) / WORDS_PER_MINUTE)),
  }
}

/* Newest first. */
export const writeups = Object.entries(files)
  .map(([path, raw]) => toWriteup(path, raw))
  .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title))

/* Old links ended in `.md`; they still lead to the writeup. */
export function findWriteup(slug = '') {
  const clean = decodeURIComponent(slug).replace(/\.md$/, '')
  const index = writeups.findIndex((w) => w.slug === clean)
  if (index === -1) return null
  return { writeup: writeups[index], newer: writeups[index - 1] ?? null, older: writeups[index + 1] ?? null }
}

const languageNames = { fr: 'French', en: 'English' }
export function languageName(lang) {
  return languageNames[lang] ?? lang.toUpperCase()
}

export function formatMonth(date) {
  if (!date) return ''
  return new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(date))
}

export function formatDay(date) {
  if (!date) return ''
  return new Intl.DateTimeFormat('en', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(date),
  )
}

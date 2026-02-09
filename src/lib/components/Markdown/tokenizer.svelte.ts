import Code from '$lib/components/Markdown/renderers/Code.svelte'
import Heading from '$lib/components/Markdown/renderers/Heading.svelte'
import Image from '$lib/components/Markdown/renderers/Image.svelte'
import Link from '$lib/components/Markdown/renderers/Link.svelte'
import { marked, type MarkedToken, type Token, type Tokens, } from 'marked'
import type { ComponentProps, } from 'svelte'

const isMarkedToken = (token: Token,): token is MarkedToken => {
  return [
    'blockquote',
    'br',
    'code',
    'codespan',
    'def',
    'del',
    'em',
    'escape',
    'heading',
    'hr',
    'html',
    'image',
    'link',
    'list',
    'list_item',
    'paragraph',
    'space',
    'strong',
    'table',
    'tag',
    'text',
  ].includes(token.type,)
}

export type SupportedToken =
  | { type: 'image', value: SupportedToken[], props: Omit<ComponentProps<typeof Image>, 'children'>, }
  | { type: 'heading', value: SupportedToken[], props: Omit<ComponentProps<typeof Heading>, 'children'>, }
  | { type: 'link', value: SupportedToken[], props: Omit<ComponentProps<typeof Link>, 'children'>, }
  | { type: 'code', value: string, props: Omit<ComponentProps<typeof Code>, 'children'>, }
  | { type: 'list', value: SupportedToken[], }
  | { type: 'list_item', value: SupportedToken[], }
  | { type: 'paragraph', value: SupportedToken[], }
  | { type: 'italics', value: SupportedToken[], }
  | { type: 'bold', value: SupportedToken[], }
  | { type: 'text', value: SupportedToken[] | string, }
  | { type: 'newline', }
  | { type: 'space', }
  | { type: 'unsupported', value: SupportedToken[], }

const isImageToken = (token: Token,): token is Tokens.Image => {
  return token.type === 'image'
}
const processMarkedImageToken = (token: Tokens.Image, type: 'figure' | 'inline',): SupportedToken => {
  return {
    type: 'image',
    value: token.tokens.map(processMarkedToken,),
    props: {
      src: token.href,
      title: token.title,
      alt: token.text,
      type,
    },
  }
}

export const processMarkedToken = (token: Token,): SupportedToken => {
  if (!isMarkedToken(token,)) {
    return {
      type: 'unsupported',
      value: (token satisfies { tokens?: Token[], }).tokens?.map(processMarkedToken,) ?? [],
    }
  }
  if (token.type === 'text') {
    return {
      type: 'text',
      value: token.tokens ? token.tokens.map(processMarkedToken,) : token.text,
    }
  } else if (token.type === 'br') {
    return {
      type: 'newline',
    }
  } else if (token.type === 'em') {
    return {
      type: 'italics',
      value: token.tokens.map(processMarkedToken,),
    }
  } else if (token.type === 'strong') {
    return {
      type: 'bold',
      value: token.tokens.map(processMarkedToken,),
    }
  } else if (token.type === 'heading') {
    return {
      type: 'heading',
      value: token.tokens.map(processMarkedToken,),
      props: {
        level: token.depth,
      },
    }
  } else if (token.type === 'list') {
    return {
      type: 'list',
      value: token.items.map(processMarkedToken,),
    }
  } else if (token.type === 'list_item') {
    return {
      type: 'list_item',
      value: token.tokens.map(processMarkedToken,),
    }
  } else if (token.type === 'paragraph') {
    if (token.tokens.length === 1 && isImageToken(token.tokens[0],)) {
      return processMarkedImageToken(token.tokens[0], 'figure',)
    }
    return {
      type: 'paragraph',
      value: token.tokens.map(processMarkedToken,),
    }
  } else if (token.type === 'space') {
    return {
      type: 'space',
    }
  } else if (token.type === 'escape') {
    return {
      type: 'text',
      value: token.text,
    }
  } else if (token.type === 'link') {
    return {
      type: 'link',
      value: token.tokens.map(processMarkedToken,),
      props: {
        href: token.href,
        ...(token.title ? { title: token.title, } : {}),
      },
    }
  } else if (isImageToken(token,)) {
    return processMarkedImageToken(token, 'inline',)
  } else if (token.type === 'code') {
    return {
      type: 'code',
      value: token.text,
      props: {
        type: 'block',
      },
    }
  } else if (token.type === 'codespan') {
    return {
      type: 'code',
      value: token.text,
      props: {
        type: 'inline',
      },
    }
  }

  console.warn('Unsupported token type:', token.type,)

  return {
    type: 'unsupported',
    value: (token as { tokens?: Token[], }).tokens?.map(processMarkedToken,) ?? [],
  }
}

const dedent = (str: string,): string => {
  const lines = str.split('\n',)
  const nonEmptyLines = lines.filter((line,) => line.trim().length > 0)
  if (nonEmptyLines.length === 0) return str
  const minIndent = Math.min(
    ...nonEmptyLines.map((line,) => line.match(/^(\s*)/,)?.[1].length ?? 0),
  )
  return lines.map((line,) => line.slice(minIndent,)).join('\n',).trim()
}

export const tokenize = (text?: string,): SupportedToken[] => {
  if (!text) {
    return []
  }
  return marked.lexer(dedent(text,),).map(processMarkedToken,)
}

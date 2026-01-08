import Italics from '$lib/components/Markdown/renderers/Em.svelte'
import Generic from '$lib/components/Markdown/renderers/Generic.svelte'
import Heading from '$lib/components/Markdown/renderers/Heading.svelte'
import Link from '$lib/components/Markdown/renderers/Link.svelte'
import List from '$lib/components/Markdown/renderers/List.svelte'
import ListItem from '$lib/components/Markdown/renderers/ListItem.svelte'
import Paragraph from '$lib/components/Markdown/renderers/Paragraph.svelte'
import Space from '$lib/components/Markdown/renderers/Space.svelte'
import Bold from '$lib/components/Markdown/renderers/Strong.svelte'
import { marked, type MarkedToken, type Token, } from 'marked'
import type { Component, } from 'svelte'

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
  | {
    value: string | SupportedToken[],
    Component: Component,
    props?: Record<string, unknown>,
  }
  | {
    type: 'unsupported',
    value: SupportedToken[],
    Component: typeof Generic,
  }
  | {
    value: SupportedToken[] | string,
  }
  | {
    Component: typeof Space,
  }

export const processMarkedToken = (token: Token,): SupportedToken => {
  if (!isMarkedToken(token,)) {
    return {
      type: 'unsupported',
      value: 'tokens' in token ? token.tokens.map(processMarkedToken,) : [],
      Component: Generic,
    }
  }
  if (token.type === 'text') {
    return {
      value: token.tokens ? token.tokens.map(processMarkedToken,) : token.text,
    }
  } else if (token.type === 'em') {
    return {
      Component: Italics,
      value: token.tokens.map(processMarkedToken,),
    }
  } else if (token.type === 'strong') {
    return {
      Component: Bold,
      value: token.tokens.map(processMarkedToken,),
    }
  } else if (token.type === 'heading') {
    return {
      Component: Heading,
      value: token.tokens.map(processMarkedToken,),
    }
  } else if (token.type === 'list') {
    return {
      Component: List,
      value: token.items.map(processMarkedToken,),
    }
  } else if (token.type === 'list_item') {
    return {
      Component: ListItem,
      value: token.tokens.map(processMarkedToken,),
    }
  } else if (token.type === 'paragraph') {
    return {
      Component: Paragraph,
      value: token.tokens.map(processMarkedToken,),
    }
  } else if (token.type === 'space') {
    return {
      Component: Space,
    }
  } else if (token.type === 'escape') {
    return {
      value: token.text,
    }
  } else if (token.type === 'link') {
    return {
      Component: Link,
      value: token.tokens.map(processMarkedToken,),
      props: {
        href: token.href,
        title: token.title,
      },
    }
  }

  return {
    type: 'unsupported',
    value: 'tokens' in token ? token.tokens.map(processMarkedToken,) : [],
    Component: Generic,
  }
}

export const tokenize = (text?: string,): SupportedToken[] => {
  if (!text) {
    return []
  }

  const foo = marked.lexer(text,).flatMap(processMarkedToken,)
  return foo
}

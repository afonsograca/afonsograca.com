<script module lang="ts">
  type Type = 'email' | 'phone' | 'website' | 'linkedin' | 'github'

  const assertNever = (value: never): never => {
    throw new Error(`Unhandled case: ${value as string}`)
  }

  const typeToIcon = (type: Type): IconType => {
    if (type === 'email') return Email
    if (type === 'phone') return Phone
    if (type === 'website') return Web
    if (type === 'linkedin') return Linkedin
    if (type === 'github') return Github
    return assertNever(type)
  }

  const prefixForType = (type: Type): string => {
    if (type === 'email') return 'mailto:'
    if (type === 'phone') return 'tel:'
    if (type === 'website') return 'https://'
    if (type === 'linkedin') return 'https://linkedin.com/in/'
    if (type === 'github') return 'https://github.com/'
    return assertNever(type)
  }
</script>

<script lang="ts">
  import Text from '$lib/components/Text/Text.svelte'
  import type { Icon as IconType } from '$lib/utils/types.ts'
  import Github from '~icons/iconoir/github'
  import Web from '~icons/iconoir/internet'
  import Linkedin from '~icons/iconoir/linkedin'
  import Email from '~icons/iconoir/mail'
  import Phone from '~icons/iconoir/phone'

  interface Props {
    type: Type
    text: string
    size?: 'small' | 'medium'
  }

  let { type, text, size = 'medium' }: Props = $props()
  let Icon = $derived(typeToIcon(type))
  let prefix = $derived(prefixForType(type))
</script>

<div class="flex flex-row items-center gap-1">
  <Icon
    class={[' text-black-l1 mt-1', size === 'small' ? 'size-3' : 'size-4']}
  />
  <a href={`${prefix}${text}`} target="_blank" rel="noopener noreferrer">
    <Text
      type={size === 'small' ? 'legal' : 'bodySmall'}
      class="text-black-l1"
      inline>{text}</Text
    >
  </a>
</div>
